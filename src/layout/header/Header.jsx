import { RiSearchLine } from "react-icons/ri";
import styles from './Header.module.css'
import { Button } from "@mui/material";


const menu = [
    {
        name: "Каталог",
        link: "/catalog"
    },
    {
        name: "О нас",
        link: "/about"
    },
    {
        name: "Контакты",
        link: "/contacts"
    },
    {
        name: "О компании",
        link: "/about-company"
    },
    {
        name: "Блог",
        link: "/blog"
    },
    {
        name: "Новости",
        link: "/news"
    }
]

const Header = () => {
    return (
        <div className="container-app">
            <header className={styles.header}>
                <div className={styles.header__top}>

                    <div className={styles.header__logo}>
                        <img src="/logo.png" alt="" />
                        <div>
                            <h2>TYNDYK TRAVEL</h2>
                            <p>кыялыныздагы эс алуу</p>
                        </div>
                    </div>

                    <div className={styles.header__nav}>
                        {menu.map((item) => (
                            <a key={item.name} href={item.link}>
                                {item.name}
                            </a>
                        ))}
                    </div>

                    <div className={styles.header__search}>
                        <input type="text" placeholder='пойск...' />
                        <span> <RiSearchLine size={20} /> </span>
                    </div>

                    <div style={{
                        marginRight: "25px",
                    }} className={styles.header__order_call}>
                        <Button sx={{
                            borderRadius: 40,
                            background: "#2D9CDB",
                        }} size="large" variant="contained"> Обратный звонок </Button>
                    </div>

                    <div className={styles.header__info}>
                        <h2>
                            <a style={{
                                color: "#333333",
                                fontSize: "22px",
                                fontWeight: 700,
                            }} href="tel:+996755099069">+996755099069</a>
                            <p style={{
                                color: "#333333",
                                fontWeight: 500,
                                fontSize:"15px",
                            }} >9:00 - 19:00 ежедневно</p>
                        </h2>
                    </div>

                </div>

                <div className={styles.header__bottom}></div>
            </header>
        </div>
    )
}

export default Header