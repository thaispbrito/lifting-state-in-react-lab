// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = (props) => {
    return (
        <ul>
            {props.ingredients.map((ingredient, index) => {
                return (
                <li key={index} style={{ backgroundColor: ingredient.color }}>
                    {ingredient.name} 
                    <button 
                        type="button"
                        onClick = {() => props.removeFromBurger(index)}
                    > 
                        -
                    </button> 
                </li>
                );
            })}
        </ul>
    );
};


export default BurgerStack;