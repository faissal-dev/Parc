import { NavLink} from "react-router-dom";
import { MdSettings } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';  // groupe de personnes
import { FaChartBar } from 'react-icons/fa';  // barre de statistiques
import { GiWorld } from 'react-icons/gi';   // icône monde plus stylisée
import { FaPen } from 'react-icons/fa';   // stylo classique






const AdminMenu = () => {
  return (
    <div className="text-center mt-4">
      <div className="list-group">
        {/* 🛠️ Titre Admin Panel avec style amélioré */}
        <NavLink className="list-group-item text-light bg-primary fw-bold admin-menu">
          <MdSettings size={30} color="" />Admin Panel
        </NavLink>

        {/* 📌 Lien vers la gestion des utilisateurs */}
        <NavLink
          to="/admin/users"
          className="list-group-item list-group-item-action"
>
                <FaUsers size={30} color="" />   Gestion des Touristes
        </NavLink>

        {/* 📊 Lien vers les statistiques des touristes */}
        <NavLink
          to="/admin/users/CountByCountry"
          className="list-group-item list-group-item-action"
>
        <GiWorld size={30} color="blue" />  touristes par pays
        </NavLink>

        <NavLink
          to="/admin/users/all/statistique"
          className="list-group-item list-group-item-action"
> 
<FaChartBar size={30} color="green" />  Statistiques des touristes 
</NavLink>

        {/* ✏️ Lien vers la modification du profil admin */}
        <NavLink
          to="/admin/details"
          className="list-group-item list-group-item-action"
>
        <FaPen size={20} color="orange" />  Modifier mes informations
        </NavLink>
      </div>
    </div>
);
};

export default AdminMenu;
