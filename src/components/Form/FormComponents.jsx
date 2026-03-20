import styled from 'styled-components';

export const IncentiviseForm = styled.form`
max-width: 500px;
background-color: #fff;
height:auto;
width: 100%;
border-radius: 20px;
margin-bottom: 50px;
    margin-top: 50px;
`;
export const Title = styled.h2`
color: #000;
    font-size: 27px;
    text-align: center;
    margin-bottom: 20px;
    margin-top: 40px;
`;

export const Subtitle = styled.p`
color: #000;
text-align: center;
font-size: 15px;
padding: 0 10px;
margin-bottom: 20px;
`;
export const StarRatingWrapper = styled.div`
display: flex;

justify-content: center;
`;

export const Star = styled.div`

`;

export const StarIcon = styled.label`
  display: block;
  width: 30px;
  height: 30px;
  cursor: pointer;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 16 16"><path id="star-filled" fill="%23C0C0C0" d="M7.322 1.038c.255-.622 1.066-.633 1.341-.034l.015.034 1.773 4.316 4.685.341c.662.048.926.796.468 1.245l-.025.023-.026.023-3.585 3.008 1.12 4.523c.16.644-.468 1.127-1.037.832l-.03-.015-.028-.017L8 12.857l-3.993 2.46c-.564.348-1.217-.103-1.109-.735l.006-.032.008-.033 1.12-4.523L.446 6.986C-.063 6.56.162 5.8.795 5.703l.034-.005.035-.003 4.685-.34 1.773-4.317z" transform="translate(-116 -202) translate(37 186) translate(39 14) translate(0 2) translate(40)"/><clipPath id="star-filled-mask"><use xlink:href="%23star-filled"/></clipPath></svg>') no-repeat;
  &.yellow {
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 16 16"><path id="star-filled" fill="%23FFAA4E" d="M7.322 1.038c.255-.622 1.066-.633 1.341-.034l.015.034 1.773 4.316 4.685.341c.662.048.926.796.468 1.245l-.025.023-.026.023-3.585 3.008 1.12 4.523c.16.644-.468 1.127-1.037.832l-.03-.015-.028-.017L8 12.857l-3.993 2.46c-.564.348-1.217-.103-1.109-.735l.006-.032.008-.033 1.12-4.523L.446 6.986C-.063 6.56.162 5.8.795 5.703l.034-.005.035-.003 4.685-.34 1.773-4.317z" transform="translate(-116 -202) translate(37 186) translate(39 14) translate(0 2) translate(40)"/><clipPath id="star-filled-mask"><use xlink:href="%23star-filled"/></clipPath></svg>') no-repeat;
  }

`;

export const StarInput = styled.input`
  display: none;

  &:checked ~ ${StarIcon},
  &:checked ~ ${StarIcon} ~ ${StarIcon},
  &:checked ~ ${StarIcon} ~ ${StarIcon} ~ ${StarIcon},
  &:checked ~ ${StarIcon} ~ ${StarIcon} ~ ${StarIcon} ~ ${StarIcon},
  &:checked ~ ${StarIcon} ~ ${StarIcon} ~ ${StarIcon} ~ ${StarIcon} ~ ${StarIcon} {
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 16 16"><path id="star-filled" fill="%23FFAA4E" d="M7.322 1.038c.255-.622 1.066-.633 1.341-.034l.015.034 1.773 4.316 4.685.341c.662.048.926.796.468 1.245l-.025.023-.026.023-3.585 3.008 1.12 4.523c.16.644-.468 1.127-1.037.832l-.03-.015-.028-.017L8 12.857l-3.993 2.46c-.564.348-1.217-.103-1.109-.735l.006-.032.008-.033 1.12-4.523L.446 6.986C-.063 6.56.162 5.8.795 5.703l.034-.005.035-.003 4.685-.34 1.773-4.317z" transform="translate(-116 -202) translate(37 186) translate(39 14) translate(0 2) translate(40)"/><clipPath id="star-filled-mask"><use xlink:href="%23star-filled"/></clipPath></svg>') no-repeat;
  }
`;

export const QuestionsContainer = styled.div`
padding: 0 25px;
`;
export const QuestionsBox = styled.div`
max-width: 450px;
`;

export const QuestionsLabel = styled.label`
display: block;
padding: 20px;
font-size: 14px;
border: 2px solid black;
text-align: center;
margin-bottom: 20px;
border-radius: 35px;
color: #000;
cursor: pointer;
`;
export const QuestionsInput = styled.input`
display: none;
&:checked + ${QuestionsLabel} {
  border: 2px solid #2189ff;
}
`;

export const ReviewBox = styled.div`
display: flex;
    justify-content: center;
    padding: 0 25px;
    flex-direction: column;
`;
export const ReviewField = styled.textarea`
    width: 100%;
    margin: 0 auto;
    border-radius: 20PX;
    padding: 10px;
    font-family: 'SamsungOne', arial, sans-serif;
    background: #f5f5f5;
    border: 2px solid #f5f5f5;
    box-sizing: border-box;
    `;
export const UserDetails = styled.div`
margin-top: 20px;
display: flex;
justify-content: center;
padding: 0 25px;
`;


export const UserEmail = styled.input`
width: 100%;
box-sizing: border-box;
border-radius: 20PX;
display: block;
background: #f5f5f5;
border: 2px solid #f5f5f5;
padding: 10px;
font-size: 14px;
`;
export const UserName = styled.input`
width: 90%;
box-sizing: border-box;
border-radius: 20PX;
display: block;
background: #f5f5f5;
border: 2px solid #f5f5f5;
padding: 10px;
font-size: 14px;
`;

export const AgreementBox = styled.div`

    padding: 0 25px;
    margin-top: 20px;
`;
export const AgreeCheckbox = styled.input`
  appearance: auto !important;
  transform: scale(1);
`;
export const AgreeLabel = styled.label`
color: #000;
font-size: 12px;
padding-left: 10px;
`;

export const SubmitBox = styled.div`
margin-top: 40px;
    display: flex;
    justify-content: center;
`;

export const SubmitButton = styled.button`
color: #fff;
    background-color: #000;
    border-radius: 20PX;
    padding: 10px 24px 11px 24px;
    font-size: 14px;
    font-weight: bold;
    line-height: 19px;
    white-space: nowrap;
    margin-bottom: 30px;
    border: none;
    cursor: pointer;
`;

export const Userbox = styled.div`
display: flex;
    flex-direction: column;
    width: 100%;
`;
export const ErrorMessage = styled.p`
color:red;
font-size: 13px;
`;

export const SuccessBox = styled.div`
display:flex;
justify-content: center;
margin-bottom:  10px;

`;
export const SuccessMessage = styled.p`
font-size: 27px;
font-weight:bold;
padding: 0 10px;
color: #000;
text-align:center;
`;
export const RatingError = styled.div`
display:flex;
justify-content: center;
`;
export const VoucherBox = styled.div`
margin-top: 10px;
margin-bottom: 50px;

max-width: 700px;
width: 100%;
background-color: #fff;

justify-content: center;
flex-direction: column;
align-items: center;
`;

export const VoucherTitle = styled.p`
font-size: 27px;
color: #000;
text-align:center;
margin-top: 40px;
padding: 0 10px;

`;

export const VoucherText = styled.p`
font-size: 15px;
color: #000;
text-align: center;
margin-bottom: 20px;
`;

export const VoucherCodeContainer = styled.div`

`;

export const VoucherCodes = styled.p`
font-size: 36px;
color: #000;
text-align:center;
margin-bottom: 20px;
`;
export const VoucherCopyButton = styled.button`
color: #fff;
    background-color: #000;
    border-radius: 20PX;
    padding: 10px 24px 11px 24px;
    font-size: 14px;
    font-weight: bold;
    line-height: 19px;
    white-space: nowrap;
    margin-bottom: 30px;
    max-width: 800px;
    margin-top: 30px;
    margin: 0 auto;
    display: block;
    margin-top: 50px;
    margin-bottom: 40px;
    border: none;
    cursor: pointer;

`;

export const CopytoClipboard = styled.p`
text-align: center;
font-size: 15px;
color: #000;
font-weight: bold;
margin-bottom: 20px;
`;

export const DuplicationSubmitBox = styled.div`
margin-top: 30px;
    margin-bottom: 50px;
    max-width: 700px;
    width: 100%;
    background-color: #fff;
    justify-content: center;
    flex-direction: column;

`;

export const DuplicationTitle = styled.p`
text-align:center;
font-size: 26px;
color: #000;
font-weight: bold;
margin-bottom: 20px;
`;

export const DuplicationText = styled.p`
text-align:center;
font-size: 15px;
color: #000;
margin-bottom: 20px;
`;