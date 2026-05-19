import Button from 'react-bootstrap/Button';

const CustomButton = ({ children, onClick }) => {
    return <Button
        variant={children === "+1" ? "success" : "danger"}
        style={{marginRight: children === "+1" ? "1rem" : "0"}}
        onClick={onClick}>
        {children}
    </Button>
        ;
}

export default CustomButton;