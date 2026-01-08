import React, { Component } from 'react';
import "./ContactFormStyle.css"

class ContactForm extends Component {
    state = {  } 
    render() { 
        return (
            <>
            <div className="contactus">
                <div className="card">
                    <div className="icon"><ion-icon name="call-outline"></ion-icon></div>
                    <div className="cardtitle">شماره تماس پشتیبانی</div>
                    <div className="cardinfo">08338395127-09364812065</div>
                </div>
                <div className="card">
                    <div className="icon"><ion-icon name="mail-outline"></ion-icon></div>
                    <div className="cardtitle">آدرس ایمیل</div>
                    <div className="cardinfo"><a href = "mailto: info@apntw.com" style={{color:"#000"}}>info@apntw.com</a></div>
                </div>
                <div className="card">
                    <div className="icon"><ion-icon name="alarm-outline"></ion-icon></div>
                    <div className="cardtitle">ساعت کاری</div>
                    <div className="cardinfo"><div>شنبه تا پنجشنبه</div><div>همه روزه از ساعت 9 تا 17</div><div>پنجشنبه ها 9 الی 13</div></div>
                </div>
                <div className="card">
                    <div className="icon"><ion-icon name="location-outline"></ion-icon></div>
                    <div className="cardtitle">آدرس دفتر مرکزی</div>
                    <div className="cardinfo"><div>کرمانشاه، شهرک حافظیه</div><div>کوچه سهند، پلاک 12</div></div>
                </div>
            </div>
            
            </>
        );
    }
}
 
export default ContactForm;