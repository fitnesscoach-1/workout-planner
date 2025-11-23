type NavLinkPorps = {
    label : string ; 
};

function NavLink({label} : NavLinkPorps)
{
    return(
        <button style={{
            background : 'transparent',
            fontSize : '18px',
            cursor : 'pointer'
        }}
       className="nav-links" >{label}</button>
    )
}

export default NavLink;