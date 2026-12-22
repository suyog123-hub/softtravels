import { useState } from 'react'
import { Link } from 'react-router-dom'

import { useApi } from '../hooks/useApi'
import PageTitle from '../components/PageTitle'

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function Faq() {
  const { data: faqs } = useApi('/faqs/')
  const [activeTab, setActiveTab] = useState(0)
  const [openItems, setOpenItems] = useState({})

  const categories = []
  faqs.forEach((faq) => {
    if (!categories.includes(faq.category)) categories.push(faq.category)
  })

  const toggle = (id) =>
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <>
      <PageTitle title="Frequently Asked Questions" crumbs={['Frequently Asked Questions']} />

      {/* Faq Section */}
      <section className="faq section" id="faq">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-start gy-4">
            <div className="col-lg-5" data-aos="fade-up" data-aos-delay="200">
              <div className="faq-sidebar">
                <div className="faq-image">
                  <img src="/assets/img/illustration/illustration-5.webp" alt="FAQ Image" className="img-fluid" loading="lazy" />
                </div>
                <div className="contact-box">
                  <h3>
                    <i className="bi bi-headset"></i>
                    Need Assistance?
                  </h3>
                  <p>
                    Donec rutrum congue leo eget malesuada. Quisque velit nisi, pretium ut lacinia
                    in, elementum id enim.
                  </p>
                  <Link className="btn-contact" to="/contact">Connect with Support</Link>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="faq-tabs">
                <ul className="nav nav-pills mb-4" data-aos="fade-up" data-aos-delay="100" id="faqTabs-faq" role="tablist">
                  {categories.map((category, i) => (
                    <li className="nav-item" role="presentation" key={category}>
                      <button
                        aria-controls={`${slug(category)}-faq`}
                        aria-selected={activeTab === i}
                        className={`nav-link${activeTab === i ? ' active' : ''}`}
                        onClick={() => setActiveTab(i)}
                        id={`${slug(category)}-tab-faq`}
                        role="tab"
                        type="button"
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="tab-content" id="faqTabsContent-faq">
                  {categories.map((category, i) => (
                    <div
                      aria-labelledby={`${slug(category)}-tab-faq`}
                      className={`tab-pane fade${activeTab === i ? ' show active' : ''}`}
                      id={`${slug(category)}-faq`}
                      role="tabpanel"
                      key={category}
                    >
                      <div className="accordion" id={`${slug(category)}Accordion-faq`}>
                        {faqs
                          .filter((faq) => faq.category === category)
                          .map((faq) => (
                            <div
                              className={`faq-item${openItems[faq.id] ? ' faq-active' : ''}`}
                              data-aos="fade-up"
                              data-aos-delay="150"
                              key={faq.id}
                            >
                              <h3 onClick={() => toggle(faq.id)}>{faq.question}</h3>
                              <div className="faq-content">
                                <p>{faq.answer}</p>
                              </div>
                              <i className="bi bi-chevron-down faq-toggle" onClick={() => toggle(faq.id)}></i>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
