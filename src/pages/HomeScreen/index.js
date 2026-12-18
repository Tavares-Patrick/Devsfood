import React, { useState, useEffect } from 'react';
import { 
    Container, 
    CategoryArea, 
    CategoryList, 
    ProductArea, 
    ProductList,
    ProductPaginationArea,
    ProductPaginationItem 
} from './styled';
import ReactTooltip from 'react-tooltip';

import api from '../../api';

import Header from '../../components/Header';
import CategoryItem from '../../components/CategoryItem';
import ProductItem from '../../components/ProductItem';
import Modal from '../../components/Modal';
import ModalProduct from '../../components/ModalProduct';

export default function HomeScreen() {
    const [headerSearch, setHeaderSearch] = useState('');
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [categoryError, setCategoryError] = useState('');
    const [productError, setProductError] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const [modalStatus, setModalStatus] = useState(false);
    const [modalData, setModalData] = useState({});

    const [activeCategory, setActiveCategory] = useState(0);
    const [activePage, setActivePage] = useState(1);
    const [activeSearch, setActiveSearch] = useState('');

    useEffect(() => {
        const searchTimer = setTimeout(() => {
            setActiveSearch(headerSearch);
            setActivePage(1);
        }, 2000);

        return () => clearTimeout(searchTimer);
    }, [headerSearch]);

    useEffect(() => {
        let isCurrent = true;
        const getCategories = async () => {
            try {
                const cat = await api.getCategories();
                if (!isCurrent) return;
                if (cat && cat.error === '' && Array.isArray(cat.result)) {
                    setCategories(cat.result);
                } else {
                    setCategoryError(cat && cat.error ? cat.error : 'Não foi possível carregar as categorias.');
                }
                ReactTooltip.rebuild();
            } catch (error) {
                if (isCurrent) {
                    setCategoryError('Não foi possível carregar as categorias. Verifique sua conexão e tente novamente.');
                    console.error('Erro ao buscar categorias:', error);
                }
            }
        };

        getCategories();
        return () => { isCurrent = false; };
    }, []);

    const handleProductClick = (data) => {
        setModalData(data);
        setModalStatus(true);
    }

    useEffect(() => {
        let isCurrent = true;
        setIsLoading(true);
        setProducts([]);
        setProductError('');

        const loadProducts = async () => {
            try {
                const response = await api.getProducts(activeCategory, activePage, activeSearch);
                if (!isCurrent) return;
                if (response && response.error === '' && response.result && Array.isArray(response.result.data)) {
                    setProducts(response.result.data);
                    setTotalPages(Number(response.result.pages) || 0);
                    if (response.result.page) setActivePage(Number(response.result.page));
                } else {
                    setTotalPages(0);
                    setProductError(response && response.error ? response.error : 'Não foi possível carregar os produtos.');
                }
                setIsLoading(false);
            } catch (error) {
                if (isCurrent) {
                    setTotalPages(0);
                    setIsLoading(false);
                    setProductError('Não foi possível carregar os produtos. Verifique sua conexão e tente novamente.');
                    console.error('Erro ao buscar produtos:', error);
                }
            }
        };

        loadProducts();
        return () => { isCurrent = false; };
    }, [activeCategory, activePage, activeSearch]);

    return (
        <Container>
            <Header search={headerSearch} onSearch={setHeaderSearch} />

            {categories.length > 0 &&
                <CategoryArea>
                    Selecione uma categoria
                    <CategoryList>
                        <CategoryItem
                            data={{ id: 0, name: 'Todas as categorias', image: '/assets/food-and-restaurant.png' }}
                            activeCategory={activeCategory}
                            onClick={() => { setActiveCategory(0); setActivePage(1); }}
                        />
                        {categories.map((item) => (
                            <CategoryItem
                                key={item.id}
                                data={item}
                                activeCategory={activeCategory}
                                onClick={() => { setActiveCategory(item.id); setActivePage(1); }}
                            />
                        ))}
                    </CategoryList>

                </CategoryArea>
            }

            {(categoryError || productError) && <p role="alert">{categoryError || productError}</p>}

            {!productError && !isLoading && products.length === 0 && <p>Nenhum produto encontrado.</p>}
            {isLoading && <p role="status">Carregando produtos...</p>}

            {products.length > 0 && 
                <ProductArea>
                    <ProductList>
                        {products.map((item, index)=>(
                            <ProductItem
                            key={index}
                            data={item}
                            onClick={handleProductClick}
                            />
                        ))}
                    </ProductList>
                </ProductArea>
            }

            {totalPages > 0 && 
                <ProductPaginationArea>
                    {Array(totalPages).fill(0).map((item, index)=>(
                        <ProductPaginationItem 
                            key={index} 
                            active={activePage}
                            current={index + 1}
                            onClick={()=> setActivePage(index+1)}
                        >
                            {index + 1}
                        </ProductPaginationItem>
                    ))}
                </ProductPaginationArea>
            }

            <Modal status={modalStatus} setStatus={setModalStatus}>
                <ModalProduct data={modalData} setStatus={setModalStatus}/>
            </Modal>
        </Container>
    );
}