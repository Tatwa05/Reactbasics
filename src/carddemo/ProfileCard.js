import './style.css'
import profile from './tatwa.jpg'

export default function ProfileCard()
{
    const gender = <h4>GENDER : Male</h4> //React Element

    return(
        
        <div className="card" >

             
             <img src={profile} alt="profile" width="50%" />
             <h3>ID : 2200031631</h3>
             <h3>Name : KONA TATWA DARSAN</h3>
             <p style={{fontSize : "15pt", color:"red"}}>DEPARTMENT : CSE(HONORS)</p>
             <p style={{fontWeight : 'bold'}}>YEAR : 2</p>
             <i>2200031631@kluniversity.in</i><br/>
             <i>9441273588</i><br/>
             {gender}

        </div>
    )
}