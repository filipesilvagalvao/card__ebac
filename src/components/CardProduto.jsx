// import styles from "./CardProduto.module.css"
import { useState } from "react"
import styled from "styled-components"

function CardProduto() {
    const [add, setAdd] = useState(false)

    const Card = styled.article`
        border: 1px solid #384d5e;
        width: min(400px, 100%);
        border-radius: 5px;
        color: #ddd;
        position: relative;
        background-color: #202325;
    `
    const Card__product = styled.figure`
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    `
    const Card__img = styled.img`
        width: 100%;
        padding: 10px;
        border-radius: 15px;
    `
    const Card__name = styled.figcaption`
        background-color: #198754;
        width: 100%;
        text-align: center;
        color: #000;
        padding: 5px 0;
        text-transform: uppercase;
        opacity: 0.9;
    `
    const Card__price = styled.p`
        padding: 10px;
        font-size: 1.5rem;
    `
    const Card__addCart = styled.button`
        position: absolute;
        top: 0;
        right: 0;
        font-size: 1.5rem;
        background-color: ${add? "#198754": "#6c757d"};
        border: none;
        border-radius: 0 0 0 5px;
        padding: 5px;
        cursor: pointer;
    `
    return (
        <Card>
            <Card__product>
                <Card__img src="/src/components/produto-img.webp" />
                <Card__name>Caixa de som JBL</Card__name>
            </Card__product>


            <Card__price>R$ 2099,80</Card__price>

            <Card__addCart onClick={()=>setAdd(!add)}>
                <i className="fa-solid fa-cart-plus"></i>
            </Card__addCart>
        </Card>

    )
}

export default CardProduto