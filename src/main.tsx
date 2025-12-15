import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import Shape from './Merging/Shape.tsx';
import AnimalFood from './Merging/Animal.tsx';
import AnimalInterface from './Merging/AnimalInterface.tsx';

import GenericValue from './Generic/GenericType.tsx';
import GenericFunc from './Generic/Genericfunc.tsx';

import Card from './UtilityTypes/Partial.tsx';
import Required from './UtilityTypes/Required.tsx';
import Omit from './UtilityTypes/Omit.tsx';
import Pick from './UtilityTypes/Pick.tsx';
import Record from './UtilityTypes/Record.tsx';
import Exclude from './UtilityTypes/Exclude.tsx';
import CardReturnType from './UtilityTypes/ReturnType.tsx';
import CardReadonly , {personData} from './UtilityTypes/ReadOnly.tsx';
import CardParameters from './UtilityTypes/Parameter.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <AnimalFood name = "Tiger" food = "Deer" honey = {false}/>
    <AnimalInterface name = "Lion" age = {10} food="Deer" />
    <Shape height = {5} breadth ={10} color= "Red"/>

    <GenericValue status = "success" data = {{name:"Nasrin", age:24}} />
    <GenericFunc />

    <Card description="New book for sale !!!" border = {true}/>
    <Required title = "Sample Required Book" description= "REQUIRED" border = {false}/>
    <Omit title = "Sample Omit Book" />
    <Pick description= "PICK" border = {true}/>
    <Record price= "less than market price" discount = "5%"/>
    <Exclude value={true} border={true} title="Sample" description={true}/>
    <CardReturnType title = "New" description="sample" value ={20} border={true}/>
    <CardReadonly title={personData.title} description={personData.description} />
    <CardParameters title="My Parameter Card" description="This card uses Parameters utility type" value={100} border={true}/>
  </StrictMode>,
)
