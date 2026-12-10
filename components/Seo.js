import Head from "next/head";
import { person, rescue } from "../config/config";

export const Seo = ({ seo, path = "/", title = seo.title }) => {
  const absolute = (p) => `${seo.url}${p}`;
  const pageUrl = absolute(path === "/" ? "" : path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: "Senior Full-Stack Engineer",
    image: absolute(seo.seo_img),
    url: seo.url,
    email: `mailto:${person.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    sameAs: [person.github, person.linkedin],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "UET Taxila" },
      {
        "@type": "CollegeOrUniversity",
        name: "NUST",
        sameAs: "https://nust.edu.pk",
      },
    ],
    knowsAbout: [
      "React Native",
      "React.js",
      "iOS Development",
      "Android Development",
      "Expo",
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Mobile Application Development",
      "Taking AI-built apps to production",
    ],
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "AI-built app to production",
        description: rescue.lead,
        serviceType: "Mobile and web app development",
        areaServed: "Worldwide",
      },
    },
    description: seo.description,
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={seo.description} />
      <meta name="author" content={person.name} />
      {seo.keywords && (
        <meta name="keywords" content={seo.keywords.join(", ")} />
      )}
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#FFFFFF" />
      <link rel="canonical" href={pageUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={absolute(seo.og_img)} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={absolute(seo.twitter_img)} />
    </Head>
  );
};
