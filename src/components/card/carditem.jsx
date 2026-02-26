import wall1 from '../../assets/images/wall1.png';
import classes from './Carditem.module.css';
export default function CardItem(){
    return(
        <div className={classes.card}>
        <div className={classes.header}>
            <img className={classes.avatar} scr={wall1} alt="profile avatar" />
            <div className={classes.userinfo}>
                <h2 className={classes.name}>Anuska Tuladhar</h2>
                <p className={classes.role}>Frontend developer</p>
            </div>
        </div>

        <div className={classes.details}>
            <div className={classes.detailItem} >
                <span className={classes.lable}>Email:</span>
                <span>anuska.tuladhar11@gmail.com</span>
            </div>
 
            <div className={classes.detailItem} >
                <span className={classes.lable}>Location:</span>
                <span>Kathmandu,Nepal</span>
            </div>
            
             
            <div className={classes.detailItem} >
                <span className={classes.lable}>Experience:</span>
                <span>3 years</span>
            </div>
            
        </div>
        <button className={classes.button}>View More</button>
        
        </div>
      
    );
}