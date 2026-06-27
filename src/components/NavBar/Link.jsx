

const Link = ({ navLink }) => {
    return (
        <li>
            <a href={navLink.path}>{navLink.name}</a>
        </li>
    );
};

export default Link;