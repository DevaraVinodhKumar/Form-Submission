import React, { useRef, useState } from 'react'


export const Form = () => {
  const [formData,setFormData] = useState(null);
  const [showData,setShowData] = useState(false);

  const formRef = useRef({
    first_name : null,
    last_name : null,
    email : null,
    password : null,
    ph_number : null,
    country : null,
    birth_date : null,
    avatar : null,
    marriage_status_yes : null,
    marriage_status_no : null,
    gender_male : null,
    gender_female:null,
    gender_other:null,
  });

  //Form handel function
  const handelSubmit = (event) => {
    event.preventDefault();

    //Extra Form values from refs
    const data = {
        first_name : formRef.current.first_name.value,
        last_name : formRef.current.last_name.value,
        email : formRef.current.email.value,
        password : formRef.current.password.value,
        ph_number : formRef.current.ph_number.value,
        country : formRef.current.country.value,
        birth_date : formRef.current.birth_date.value,
        avatar: formRef.current.avatar.files[0]
        ? URL.createObjectURL(formRef.current.avatar.files[0])
        : '',
        marriageStatus: formRef.current.marriage_status_yes.checked
        ? 'Yes'
        : 'No',
        gender: formRef.current.gender_male.checked
        ? 'Male'
        : formRef.current.gender_female.checked
        ? 'Female'
        : formRef.current.gender_other.checked
        ? 'Other'
        : '',
    };
        console.log("Form Data:", data);
        setFormData(data);
        setShowData(true);

        // Clear all input fields after submit
        formRef.current.first_name.value = "";
        formRef.current.last_name.value = "";
        formRef.current.email.value = "";
        formRef.current.password.value = "";
        formRef.current.ph_number.value = "";
        formRef.current.country.value = "";
        formRef.current.birth_date.value = "";
        formRef.current.avatar.value = "";
        formRef.current.marriage_status_yes.checked = false;
        formRef.current.marriage_status_no.checked = false;
        formRef.current.gender_male.checked = false;
        formRef.current.gender_female.checked = false;
        formRef.current.gender_other.checked = false;
  };

  return (
    <div>
        <h1>React Form Assignment</h1>
        <div>
           <form onSubmit={handelSubmit}>
              <div>
                <label htmlFor="">First Name:</label>
                <input type="text" placeholder='first name' id='first_name' ref={(element) => (formRef.current.first_name = element)}/>
                <br />
                <label htmlFor="">Last Name:</label>
                <input type="text" placeholder='last name' id='last_name' ref={(element) => (formRef.current.last_name = element)}/>
              </div>
              <div>
                <label htmlFor="">Email:</label>
                <input type="email" placeholder='Enter your Email' id='email' ref={(element) => (formRef.current.email = element)}/>
              </div>
              <div>
                <label htmlFor="">Password:</label>
                <input type="password" placeholder='Enter your password' id='password'  ref={(element) => (formRef.current.password = element)}/>
              </div>
              <div>
                <label htmlFor="">Phone Number:</label>
                <input type="number" placeholder='Enter your number' id='ph_number' ref={(element) => (formRef.current.ph_number = element)}/>
              </div>
              <div>
                <label htmlFor="">Country:</label>
                <select name="" id="country" ref={(element) => (formRef.current.country = element)} >
                    <option value="">Select an Country</option>
                    <option value="usa">USA</option>
                    <option value="uk">UK</option>
                    <option value="india">India</option>
                    <option value="canada">Canada</option>
                    <option value="france">France</option>
                    <option value="germany">Germany</option>
                    <option value="japan">Japan</option>
                    <option value="spain">Spain</option>
                    <option value="italy">Italy</option>
                    <option value="russia">Russia</option>
                    <option value="brazil">Brazil</option>
                    <option value="china">China</option>
                    <option value="indonesia">Indonesia</option>
                    <option value="malaysia">Malaysia</option>
                </select>
              </div>
              <div>
                <label htmlFor="">Birth Date:</label>
                <input type="date" id='birth_date' ref={(element) => (formRef.current.birth_date = element)}/>
              </div>
              <div>
                <label htmlFor="">Choose Avatar:</label>
                <input type="file" id='avatar' ref={(element) => (formRef.current.avatar = element)}/>
              </div>
              <div>
            <label>Marriage Status:</label>
            <label>
              <input
                type="radio"
                name="marriage_status"
                value="Yes"
                ref={(el) => (formRef.current.marriage_status_yes = el)}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="marriage_status"
                value="No"
                ref={(el) => (formRef.current.marriage_status_no = el)}
              />
              No
            </label>
          </div>

          <div>
            <label>Gender:</label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                ref={(el) => (formRef.current.gender_male = el)}
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                ref={(el) => (formRef.current.gender_female = el)}
              />
              Female
            </label>
                <label>
                <input
                    type="radio"
                    name="gender"
                    value="Other"
                    ref={(el) => (formRef.current.gender_other = el)}
                />
                Other
                </label>
            </div>

            <button type='submit'>Submit</button>
          </form>
          {/*showData && <ShowFormData formData={formData}/>*/}
        </div>
    </div>
  )
}
