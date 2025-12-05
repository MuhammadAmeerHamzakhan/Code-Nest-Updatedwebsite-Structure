// src/components/sections/ContactForm.tsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { COLORS } from '../../styles/global';

const Wrap = styled.div`
  display:grid;
  grid-template-columns: 1fr 380px;
  gap: 28px;
  align-items:start;

  @media(max-width:880px){
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: rgba(12,55,64,0.04);
  padding:24px;
  border-radius:8px;
`;

const Input = styled.input`
  width:100%;
  padding:12px 14px;
  margin-bottom:10px;
  border-radius:6px;
  border:1px solid #e6e6e6;
`;

const TextArea = styled.textarea`
  width:100%;
  padding:12px 14px;
  min-height:120px;
  border-radius:6px;
  border:1px solid #e6e6e6;
`;

const Button = styled.button`
  background:${COLORS.lightGreen};
  border:none;
  padding:12px 16px;
  color:${COLORS.white};
  border-radius:6px;
  font-weight:700;
  cursor:pointer;
`;

export default function ContactForm(){
  const [values, setValues] = useState({ firstName:'', lastName:'', email:'', phone:'', message:'' });

  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => {
    setValues(v => ({...v, [e.target.name]: e.target.value}));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: send to backend or sendgrid — for now just console
    console.log('lead', values);
    alert('Message sent (demo). Replace with real API.');
  };

  return (
    <Wrap>
      <Panel>
        <h3>Contact Us / Request Estimation</h3>
        <p>Describe your request and tell me about your project idea.</p>
        <form onSubmit={submit}>
          <TextArea name="message" placeholder="Enter your request..." onChange={onChange} />
          <div style={{display:'flex', gap:8}}>
            <Input name="firstName" placeholder="First Name" onChange={onChange} />
            <Input name="lastName" placeholder="Last Name" onChange={onChange} />
          </div>
          <Input name="email" placeholder="Email" onChange={onChange} />
          <Input name="phone" placeholder="Phone (Optional)" onChange={onChange} />
          <div style={{marginTop:8}}>
            <label><input type="checkbox" /> I accept the Terms & Privacy Policy</label>
          </div>
          <div style={{marginTop:12}}>
            <Button type="submit">Send Message</Button>
          </div>
        </form>
      </Panel>

      <div>
        <h4>What I’ll do next?</h4>
        <ol>
          <li>Contact you within 24 hours</li>
          <li>Clarify requirements</li>
          <li>Develop proposal</li>
          <li>Start partnership</li>
        </ol>
        <div style={{marginTop:18}}>
          <strong>Khrystyna Chebanenko</strong>
          <p>Client engagement manager<br/>sales@codenest.com<br/>US: 773-644-8871</p>
        </div>
      </div>
    </Wrap>
  );
}
