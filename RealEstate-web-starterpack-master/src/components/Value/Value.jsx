import React, { useState } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
  AccordionItemState
} from 'react-accessible-accordion';
import "react-accessible-accordion/dist/fancy-example.css";
import { MdOutlineArrowDropDown } from 'react-icons/md';
import data from '../../utils/accordion';
import './Value.css';

const Value = () => {
  return (
    <section className="v-wrapper">
      <div className='paddings innerWidth flexCenter v-container'>
        <div className='v-left'>
          <div className='image-container'>
            <img src="https://www.balfourbeatty.com/media/ntfh40g0/aerial-view-visualisation-of-hinkley-point-c.jpg" alt="value" width={10} />
          </div>
        </div>

        <div className='flexColStart v-right'>
          <span className='orangeText'>Digital Rehearsal</span>
          <span className='second-span'>High Level RoadMap </span>
          <span className='spantext'> Our planned revolution , starting with an H&S interactive review of our solutions, moving into supported sequence development and self-build capabilities for construction sequences. it will then expand to generate programmes and cost plans directly from digital rehearsal and ultimately leverage AI generated sequences to drive smarter faster and more efficient outcomes.</span>

          <Accordion
            className='accordion'
            allowMultipleExpanded={false}
            preExpanded={[0]}>


            {data.map((item, i) => {
              const [className,setClassName] = useState(null)
              return (
                <AccordionItem className={`accordionItem ${className}`} key={i} uuid={i}>
                  <AccordionItemHeading>
                    <AccordionItemButton className='flexCenter accordionButton'>


                      <AccordionItemState>
                        {({ expanded }) =>
                          expanded ?
                            setClassName("expanded") :
                            setClassName("collapsed")

                        }

                      </AccordionItemState>
                      <div className='flexCenter icon '>{item.icon}</div>
                      <span className='primaryText'>
                        {item.heading}
                      </span>
                      <div className=' flexCenter icon'>
                        <MdOutlineArrowDropDown size={20} />
                      </div>

                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel>
                    <p className='secondaryText'>{item.detail}</p>

                  </AccordionItemPanel>
                </AccordionItem>
              );
            })}
          </Accordion>

        </div>
      </div>
    </section>
  )
}

export default Value;