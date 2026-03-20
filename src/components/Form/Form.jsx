import React, { useState, useEffect, useRef } from 'react';
import {
  IncentiviseForm, Title, StarRatingWrapper, Star, StarInput, StarIcon, Subtitle, QuestionsContainer,
  QuestionsBox, QuestionsLabel, QuestionsInput, ReviewBox, ReviewField, UserDetails, UserName, UserEmail,
  AgreementBox, AgreeCheckbox, AgreeLabel, SubmitBox, SubmitButton, ErrorMessage, Userbox, SuccessBox, SuccessMessage, RatingError, VoucherBox,
  VoucherText,
  VoucherCodeContainer,
  VoucherCopyButton,
  VoucherTitle,
  CopytoClipboard,
  VoucherCodes,
  DuplicationSubmitBox,
  DuplicationTitle,
  DuplicationText
} from './FormComponents';
import "animate.css/animate.min.css";
import { Animated } from "react-animated-css";

import '../Dependencies/igloo.js';
import { translationCopy } from "../../data/translations";

let countryCode = window.location.origin.includes('p6-qa') ? window.location.pathname.split('/')[1] : 
window.location.origin.includes('p6') ? window.location.pathname.split('/')[3] : 
window.location.pathname === '/' ? 'uk' : window.location.pathname.split('/')[1];

// let countryCode = 'de';




const TableName = `${translationCopy[countryCode].databasetablename}`;


let outofvouchers = false;




const getAndUpdateVoucher = async (vouchercodesRef,  copytextbutton) => {

  if (countryCode !== 'mk' && countryCode !== 'al' && countryCode !== 'ba' && countryCode !== 'rs' && countryCode !== 'bg' && countryCode !== 'hr'  && countryCode !== 'si') {
    try {
      

      const sendbody = {
        tableName: TableName,
        countryCode: countryCode,
        
      };
      const response = await fetch('https://noamo7n0nc.execute-api.eu-west-2.amazonaws.com/voucher', {
        method: 'POST',
        // mode: 'cors',
        headers: {
          'Content-Type': 'application/json', // Ensure the Content-Type header is set
        },
        body: JSON.stringify(sendbody),
      });
      // console.log(response,'make');
      if (!response.ok) {
        throw new Error('No vouchers available');
      }
      
      const data = await response.json();
      // console.log(JSON.parse(data.body),'make sense');
      const fullvoucher = JSON.parse(data.body);
      vouchercodesRef.current.innerHTML = fullvoucher.voucherCode;
    } catch (error) {
      console.error('Error:', error);
      vouchercodesRef.current.innerHTML = `${translationCopy[countryCode].nomorevoucherlimittext}`;
      copytextbutton.current.style.background = '#C1C1C1';
      copytextbutton.current.disabled = true;
    }
}
}



// Example usage:


// Function to parse the query parameters from a URL
// function getQueryParameters(url) {
//     const queryParams = {};
//     const urlParts = url.split('?');

//     if (urlParts.length > 1) {
//         const queryString = urlParts[1];
//         const pairs = queryString.split('&');

//         pairs.forEach(pair => {
//             const [key, value] = pair.split('=');
//             queryParams[key] = decodeURIComponent(value);
//         });
//     }

//     return queryParams;
// }


function Fullform() {
  const fingerid = useRef(null);
  let sucessfulsubmit = useRef(null);
  let vouchers = useRef(null);
  let vouchercodes = useRef(null);
  let vouchercopytext = useRef(null);
  let duplicatesubmission = useRef(null);
  let submitbutton = useRef(null);
  let copytextbutton = useRef(null);


  const [formData, setFormData] = useState({
    name: '',
    email: '',
    review: '',
    agreeToTerms: false,
    rating: 0,
    aifeatures: [],
  });

  const [errors, setErrors] = useState({});


  const validate = () => {
    let formErrors = {};
    if (!formData.name) formErrors.name = `${translationCopy[countryCode].fielderrorname}`;
    if (!formData.review) formErrors.review = `${translationCopy[countryCode].fielderrorreview}`;
    if (!formData.email) {
      formErrors.email = `${translationCopy[countryCode].fielderrorremail}`;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = `${translationCopy[countryCode].fielderrorrinvalidemail}`;
    }
    if (!formData.agreeToTerms) formErrors.agreeToTerms = `${translationCopy[countryCode].fielderrorterms}`;

    return formErrors;
  };

  const scrollToElement = () => {
    // Scroll to the element
    vouchers.current.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToElementDuplicate = () => {
    // Scroll to the element
    duplicatesubmission.current.scrollIntoView({ behavior: 'smooth' });
  };


  const handleRatingChange = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      rating: index,
    }));
    validateField('rating', index);
    // Clear the rating error if a valid rating is selected
    if (index > 0) {
      setErrors((prevErrors) => {
        const { rating, ...rest } = prevErrors;
        return rest;
      });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox' && name === 'aifeatures') {
      const updatedFeatures = checked
        ? [...formData.aifeatures, value]
        : formData.aifeatures.filter((feature) => feature !== value);
      setFormData((prevData) => ({
        ...prevData,
        aifeatures: updatedFeatures,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
    validateField(name, type === 'checkbox' ? checked : value);
  };
  const p = window.s;


  const sendLinkData = (data) => {
    if (typeof p !== 'undefined') {
        p.linkTrackVars = 'eVar33, events';
        p.linkTrackEvents = 'event33';
        p.events = 'event33';
        p.eVar33 = data;
        p.tl(true, 'o', data);
    } else {
        console.error('Tracking object "p" is not defined.');
    }
};


  const validateField = (name, value) => {
    let fieldErrors = { ...errors };

    switch (name) {
      case 'name':
        if (!value) {
          fieldErrors.name = `${translationCopy[countryCode].fielderrorname}`;
        } else {
          delete fieldErrors.name;
        }
        break;
      case 'review':
        if (!value) {
          fieldErrors.review = `${translationCopy[countryCode].fielderrorreview}`;
        } else {
          delete fieldErrors.review;
        }
        break;
      case 'email':
        if (!value) {
          fieldErrors.email = `${translationCopy[countryCode].fielderrorremail}`;
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          fieldErrors.email = `${translationCopy[countryCode].fielderrorrinvalidemail}`;
        } else {
          delete fieldErrors.email;
        }
        break;
      case 'agreeToTerms':
        if (!value) {
          fieldErrors.agreeToTerms = `${translationCopy[countryCode].fielderrorterms}`;
        } else {
          delete fieldErrors.agreeToTerms;
        }
        break;

      // case 'rating':

      //    if (value === 0) {
      //     fieldErrors.rating = 'Please provide a star rating';
      //   } else {
      //     delete fieldErrors.rating;
      //   }
      //   break;

      default:
        break;
    }

    setErrors(fieldErrors);
  };
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `${process.env.PUBLIC_URL}/iovation.js`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };




  }, []);


  const sendapidata = async (formdata, outofvouchers) => {
    
    const fullproductID = `${translationCopy[countryCode].fullproductID}`
    const hashedEmail = await hashEmail(formdata.email); // Hash the email


    const request = 'tagid_AiFeatureReview/';
    const area = `${translationCopy[countryCode].region}`;
    const apiUrl = 'https://stg.api.bazaarvoice.com/data/submitreview.json';
    const latestApiVersion = '5.4';
    const title =  "Fold6 AI Review";
    const productId = fullproductID;
    const nickname = formdata.name;
    const email = formdata.email;
    const fullrating = formdata.rating;
    const reviewtext = formdata.review;
    const aiquestions = formdata.aifeatures;
    const yourKey = `${translationCopy[countryCode].prodeapikey}`;
    const deviceFingerprint = fingerid.current.value;


    // Construct the request body
    const requestBody = new URLSearchParams();
    requestBody.append('ApiVersion', latestApiVersion);
    requestBody.append('locale', area);
    requestBody.append('productId', productId);
    requestBody.append('Action', 'submit');
    requestBody.append('title', title);
    requestBody.append('reviewtext', reviewtext);
    requestBody.append('rating', fullrating);
    requestBody.append('rating_value', fullrating);
    requestBody.append('campaignId', 'Fold6_AI_Reviews_July_2024');
    if(countryCode !=='mk' || countryCode !=='al' || countryCode !=='ba' || countryCode !=='rs' || countryCode !=='bg' || countryCode !=='hr' || countryCode !=='si'  ){

    requestBody.append('contextdatavalue_IncentivizedReview', 'True');
    }
    aiquestions.forEach((aiquestion) => {
      requestBody.append(`${request}${aiquestion}`, true);
    });
    requestBody.append('agreedtotermsandconditions', true);
    requestBody.append('usernickname', nickname);
    requestBody.append('useremail', email);
    requestBody.append('userid', hashedEmail);
    requestBody.append('PassKey', yourKey);
    requestBody.append('devicefingerprint', deviceFingerprint);

    // Here you can send the request body using your preferred method (fetch, axios, etc.)
    // Example with fetch:
    fetch(apiUrl, {
      method: 'POST',

      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'

      },
      body: requestBody.toString(),
    })
      .then(response => response.json())
      .then(data => {

        console.log('Success:', data);
        // console.log('Full error', data.Errors.length);

        if (data.HasErrors === false) {
          sendLinkData("rewarded-galaxy-reviews-fold6:form_submission");
          setFormData({
            name: '',
            email: '',
            review: '',
            agreeToTerms: false,
            rating: 0,
            aifeatures: [],
          });
          setErrors({});


          vouchers.current.style.display = 'block';



          duplicatesubmission.current.style.display = 'none';
          sucessfulsubmit.current.innerHTML = `${translationCopy[countryCode].succesfullsubmittext}`;
          submitbutton.current.style.background = '#C1C1C1';
          submitbutton.current.disabled = true;
          scrollToElement({});
          if(countryCode !=='mk' || countryCode !=='al' || countryCode !=='ba' || countryCode !=='rs' || countryCode !=='bg' || countryCode !=='hr' || countryCode !=='si'  ){
            getAndUpdateVoucher(vouchercodes, copytextbutton);
            if (outofvouchers) {
              copytextbutton.current.style.background = '#C1C1C1';
              copytextbutton.current.disabled = true;
            }
          }
        
          //console.log(outofvouchers, 'good');





        } else if (data.HasErrors === true) {
          if (data.FormErrors.FieldErrors) {
            if (data.FormErrors.FieldErrors.rating) {
              if (data.FormErrors.FieldErrors.rating.Code === 'ERROR_FORM_TOO_LOW') {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  rating: `${translationCopy[countryCode].ratingerrortext}`,
                }));

              }
            }

            if (data.FormErrors.FieldErrors.reviewtext) {
              if (data.FormErrors.FieldErrors.reviewtext.Code === "ERROR_FORM_TOO_SHORT") {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  review: `${translationCopy[countryCode].reviewlongererrortext}`,
                }));

              }
              if (data.FormErrors.FieldErrors.reviewtext.Code === "ERROR_FORM_PROFANITY") {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  review: `${translationCopy[countryCode].reviewprofanityerrortext}`,
                }));

              }
            }
            if (data.FormErrors.FieldErrors.usernickname) {
              if (data.FormErrors.FieldErrors.usernickname.Code === "ERROR_FORM_TOO_SHORT") {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  name: `${translationCopy[countryCode].shortnameerrortext}`,
                }));
              }
              if (data.FormErrors.FieldErrors.usernickname.Code === "ERROR_FORM_DUPLICATE") {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  name: `${translationCopy[countryCode].usednameerrortext}`,
                }));
              }
            }



          }
        }
        if (data.Errors.length > 0) {
          //console.log('clear');
          sucessfulsubmit.current.innerHTML = `${translationCopy[countryCode].duplicationmessagetitle}`;
          submitbutton.current.style.background = '#C1C1C1';
          submitbutton.current.disabled = true;
          //duplicatesubmission.current.style.display = 'block';
          scrollToElementDuplicate({});
          setFormData({
            name: '',
            email: '',
            review: '',
            agreeToTerms: false,
            rating: 0,
            aifeatures: [],
          });
          setErrors({});
        }

      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formErrors = validate();
    if (Object.keys(formErrors).length === 0) {
      //console.log('Form submitted:', formData);
      // const unusedVoucher = csvData.find(row => row.status === 'not used');
      // console.log(unusedVoucher,'work');
      // vouchercode.current.innerHTML = unusedVoucher.code;
      // Proceed with form submission (e.g., send data to the server)
      sendapidata(formData);

    } else {
      setErrors(formErrors);
    }
  };
  const handleCopyToClipboard = (e) => {
    e.preventDefault()
    //console.log('Work');
    let copycode = vouchercodes.current.innerHTML;
    navigator.clipboard.writeText(copycode);
    vouchercopytext.current.innerHTML = `${translationCopy[countryCode].copytoclipboardtext}`;
    setTimeout(() => {
      vouchercopytext.current.innerHTML = "";
    }, 5000);
  };
  //const unusedVoucher = csvData.find(row => row.status !== 'used');
  //console.log(unusedVoucher,'fresh and clean');
  const translatedTitle = translationCopy[countryCode].mainfeaturestitle;
  return (
    <><><IncentiviseForm onSubmit={handleSubmit}>
      <Title>{translationCopy[countryCode].overallratingtitle}</Title>
      <Subtitle>{translationCopy[countryCode].overallratingtext}</Subtitle>
      <StarRatingWrapper>
        {[1, 2, 3, 4, 5].map((index) => (
          <Star key={index}>
            <StarInput
              type="radio"
              id={`star${index}`}
              name="rating"
              value={index}
              checked={formData.rating === index}
              onChange={() => handleRatingChange(index)} />
            <StarIcon
              htmlFor={`star${index}`}
              className={formData.rating >= index ? 'yellow' : ''} />
          </Star>
        ))}

      </StarRatingWrapper>
      <RatingError>
        {errors.rating && <ErrorMessage>{errors.rating}</ErrorMessage>}
      </RatingError>
      <Title dangerouslySetInnerHTML={{ __html: translatedTitle }} />
      <Subtitle>{translationCopy[countryCode].mainfeaturestext}</Subtitle>
      <QuestionsContainer>
        <QuestionsBox>
          <QuestionsInput
            type="checkbox"
            name="aifeatures"
            value="CircleToSearchIsSuchAFantasticFeatureAndEasyToUse"
            id="aiphotoedit"
            checked={formData.aifeatures.includes("CircleToSearchIsSuchAFantasticFeatureAndEasyToUse")}
            onChange={handleChange} />
          <QuestionsLabel htmlFor='aiphotoedit'>{translationCopy[countryCode].featuresoptiononetext}</QuestionsLabel>
        </QuestionsBox>
        <QuestionsBox>
          <QuestionsInput
            type="checkbox"
            name="aifeatures"
            value="IveBeenUsingLiveTranslateAndItsSoQuick"
            id="circlesearch"
            checked={formData.aifeatures.includes("IveBeenUsingLiveTranslateAndItsSoQuick")}
            onChange={handleChange} />
          <QuestionsLabel htmlFor='circlesearch'>{translationCopy[countryCode].featuresoptiontwotext}</QuestionsLabel>
        </QuestionsBox>
        <QuestionsBox>
          <QuestionsInput
            type="checkbox"
            name="aifeatures"
            value="ImLovingTurningMySketchesIntoAiImages"
            id="voicetranslate"
            checked={formData.aifeatures.includes("ImLovingTurningMySketchesIntoAiImages")}
            onChange={handleChange} />
          <QuestionsLabel htmlFor='voicetranslate'>{translationCopy[countryCode].featuresoptionthreetext}</QuestionsLabel>
        </QuestionsBox>
        <QuestionsBox>
          <QuestionsInput
            type="checkbox"
            name="aifeatures"
            value="SmartReplyMakesRespondingToMessagesEasy"
            id="aifeatures24"
            checked={formData.aifeatures.includes("SmartReplyMakesRespondingToMessagesEasy")}
            onChange={handleChange} />
          <QuestionsLabel htmlFor='aifeatures24'>{translationCopy[countryCode].featuresoptionfourtext}</QuestionsLabel>
        </QuestionsBox>
      </QuestionsContainer>
      <Title>{translationCopy[countryCode].overallreviewtitle}</Title>
      <ReviewBox>
        <ReviewField
          id="overallreview"
          placeholder={translationCopy[countryCode].overallreviewplaceholdertext}
          cols={30}
          rows={10}
          value={formData.review}
          onChange={handleChange}
          name='review' />
        {errors.review && <ErrorMessage>{errors.review}</ErrorMessage>}
      </ReviewBox>
      <UserDetails>
        <Userbox>
          <UserName
            type='text'
            name="name"
            id="username"
            placeholder={translationCopy[countryCode].nameplaceholdertext}
            value={formData.name}
            onChange={handleChange} />
          {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
        </Userbox>
        <Userbox>
          <UserEmail
            type='email'
            name='email'
            id='useremail'
            placeholder={translationCopy[countryCode].emailplaceholdertext}
            value={formData.email}
            onChange={handleChange} />
          {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
        </Userbox>
      </UserDetails>
      <AgreementBox>
        <AgreeCheckbox
          type='checkbox'
          name="agreeToTerms"
          id="agreed"
          checked={formData.agreeToTerms}
          onChange={handleChange} />
        <AgreeLabel>
          {translationCopy[countryCode].agreetotermstext}
          <a href={`https://www.samsung.com/${countryCode}/smartphones/galaxyreviews/terms-and-conditions/`} target="_blank" rel="noopener noreferrer">
            {translationCopy[countryCode].termsandconditionstext}
          </a>
          {translationCopy[countryCode].extratermstext}<br/><br/>
          {translationCopy[countryCode].termsdisclaimer}
        </AgreeLabel>
        {errors.agreeToTerms && <ErrorMessage>{errors.agreeToTerms}</ErrorMessage>}
      </AgreementBox>
      <input type="hidden" name="blackBox" id="ioBlackBox" ref={fingerid} />
      <SubmitBox>
        <SubmitButton type="submit" ref={submitbutton}>{translationCopy[countryCode].submitbuttontext}</SubmitButton>
      </SubmitBox>
      <SuccessBox>
        <SuccessMessage ref={sucessfulsubmit}>
        </SuccessMessage>
      </SuccessBox><></>  <VoucherBox ref={vouchers} style={{ display: 'none' }}>
        <Animated
          animationIn="fadeIn"
          animationOut="fadeOut"
          animationInDuration={1000}
          animationOutDuration={1000}
          isVisible={true}
        >


{
  countryCode === "mk" || countryCode === "al" || countryCode === "ba" || countryCode === "rs" || countryCode === "bg" || countryCode === "hr" || countryCode === "si" ? (
    <VoucherTitle></VoucherTitle>
  ) : (
    <>
      <VoucherText>{translationCopy[countryCode].voucherboxtext}</VoucherText>
      <VoucherCodeContainer>
        <VoucherCodes ref={vouchercodes}></VoucherCodes>
      </VoucherCodeContainer>
      {outofvouchers === false && (
        <VoucherCopyButton onClick={handleCopyToClipboard} ref={copytextbutton}>
          {translationCopy[countryCode].copybuttontext}
        </VoucherCopyButton>
      )}
    </>
  )
}

         
        

          <Animated
            animationOut="fadeOut"

            animationOutDuration={4000}
            isVisible={true}>
            <CopytoClipboard ref={vouchercopytext} ></CopytoClipboard>
          </Animated>

        </Animated>
      </VoucherBox><></><DuplicationSubmitBox style={{ display: 'none' }} ref={duplicatesubmission}>
        <Animated
          animationIn="fadeIn"
          animationOut="fadeOut"
          animationInDuration={1000}
          animationOutDuration={1000}
          isVisible={true}
        >
          <DuplicationTitle>{translationCopy[countryCode].duplicationmessagetitle}</DuplicationTitle>
          <DuplicationText>{translationCopy[countryCode].duplicationmessagetext}</DuplicationText>
        </Animated>
      </DuplicationSubmitBox>

    </IncentiviseForm><></>
    </></>
  );
}
// Hash email function
async function hashEmail(email) {
  // Encode the email as a Uint8Array
  const encoder = new TextEncoder();
  const data = encoder.encode(email);

  // Hash the data using SHA-256
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);

  // Convert the hash buffer to a byte array
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  // Convert the byte array to a hexadecimal string
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return hashHex;
}

export default Fullform;

