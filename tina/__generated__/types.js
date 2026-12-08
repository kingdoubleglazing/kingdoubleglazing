export function gql(strings, ...args) {
  let str = "";
  strings.forEach((string, i) => {
    str += string + (args[i] || "");
  });
  return str;
}
export const SettingsPartsFragmentDoc = gql`
    fragment SettingsParts on Settings {
  __typename
  name
  legalName
  domain
  abn
  licenseNumber
  phone
  phoneTel
  phoneHref
  email
  notificationEmail
  emailCopy {
    __typename
    quoteConfirmSubject
    quoteConfirmHeading
    quoteConfirmIntro
    quoteConfirmSummaryLabel
    quoteConfirmContactNote
    contactNotifHeading
    contactNotifReplyNote
    quoteNotifConfirmButton
    quoteNotifConfirmNote
  }
  address {
    __typename
    street
    suburb
    state
    postcode
    country
    display
  }
  social {
    __typename
    facebook
    instagram
    google
  }
  logos {
    __typename
    light
    dark
    icon
  }
  pricing {
    __typename
    retrofitFromPerSqm
    retrofitFromDisplay
  }
  footerTagline
  footerBio
  warrantyBlurb
  mainNav {
    __typename
    label
    href
  }
  ctaNav {
    __typename
    label
    href
  }
  footerServicesHeading
  footerServicesNav {
    __typename
    label
    href
  }
  footerCompanyHeading
  footerCompanyNav {
    __typename
    label
    href
  }
}
    `;
export const PagePartsFragmentDoc = gql`
    fragment PageParts on Page {
  __typename
  galleryBlurb
  blocks {
    __typename
    ... on PageBlocksHero {
      variant
      badge
      headlineWhite
      headlineYellow
      subtext
      primaryCta {
        __typename
        label
        href
      }
      secondaryCta {
        __typename
        label
        href
      }
      imageSrc
      imageAlt
      showWarrantyBadge
      adaptorCaption
      accentWord
      trustItems
    }
    ... on PageBlocksTrustBar {
      items {
        __typename
        iconKey
        label
      }
    }
    ... on PageBlocksWhyRetrofit {
      eyebrow
      heading1
      heading2
      items {
        __typename
        iconKey
        headline
        sub
      }
    }
    ... on PageBlocksProcessSteps {
      heading
      subheading
      cta {
        __typename
        label
        href
      }
      steps {
        __typename
        title
        body
        callout
        imageSrc
        imageAlt
      }
    }
    ... on PageBlocksEstimateCta {
      headline
      subtext
      cta {
        __typename
        label
        href
      }
      caption
    }
    ... on PageBlocksFaq {
      heading
      subheading
      faqs {
        __typename
        q
        a
      }
    }
    ... on PageBlocksServiceSection {
      id
      eyebrow
      heading
      bodyText
      bullets
      variant
      imageSrc
      imageAlt
      primaryCta {
        __typename
        label
        href
      }
      secondaryCta {
        __typename
        label
        href
      }
    }
    ... on PageBlocksStoryWithStats {
      eyebrow
      paragraphs
      quote
      stats {
        __typename
        value
        label
      }
    }
    ... on PageBlocksWarrantyCoverage {
      coveredEyebrow
      coveredHeading
      notCoveredEyebrow
      notCoveredHeading
      claimEyebrow
      coveredItems {
        __typename
        item
        detail
      }
      notCoveredItems {
        __typename
        item
        detail
      }
      claimSteps
    }
    ... on PageBlocksContactCards {
      phoneSublabel
      emailSublabel
      serviceAreaLabel
      serviceAreaValue
      areaSublabel
      emergencyLabel
      emergencyValue
      emergencySublabel
    }
    ... on PageBlocksContactForm {
      heading
    }
    ... on PageBlocksCtaBanner {
      heading
      subtext
      primaryCta {
        __typename
        label
        href
      }
      secondaryCta {
        __typename
        label
        href
      }
      trustItems
    }
    ... on PageBlocksGlassComparison {
      eyebrow
      heading
      subtext
      secondStoreySurcharge
      quieterLabel
      lessHeatLabel
      getMyPriceLabel
      selectedLabel
      specLinkLabel
      pressHint
      eastWestBold
      eastWestBody
      comparisonNote
      step1Label
      step1Heading
      measureInstruction
      measureNote
      addWindowLabel
      changeLabel
      step2Label
      yourQuoteLabel
      noMeasurementsHint
      accuracyNote
      measurementOffNote
      budgetPrompt
      sendQuoteLabel
      dialogTitle
      dialogDescription
      modalQuoteSummaryLabel
      modalSubmitLabel
      modalSendingLabel
      modalErrorMessage
      successEyebrow
      successTitle
      successBody
      startNewQuoteLabel
    }
    ... on PageBlocksGlassTechSpecs {
      eyebrow
      heading
      description
    }
    ... on PageBlocksAdaptorDisclosure {
      heading
      mobileSubtitle
      body1
      body2
    }
    ... on PageBlocksFreeAdvice {
      eyebrow
      headingLine1
      headingLine2
      body
      buttonLabel
    }
    ... on PageBlocksWhatElseStrip {
      eyebrow
      heading
      cta {
        __typename
        label
        href
      }
      services {
        __typename
        label
        href
      }
    }
    ... on PageBlocksEmergencyStrip {
      boldText
      text
      cta {
        __typename
        label
        href
      }
    }
    ... on PageBlocksOwnerBio {
      eyebrow
      name
      role
      imageSrc
      imageAlt
      paragraphs
      quote
      cta {
        __typename
        label
        href
      }
    }
  }
}
    `;
export const GalleryPartsFragmentDoc = gql`
    fragment GalleryParts on Gallery {
  __typename
  src
  alt
  category
  caption
  order
}
    `;
export const PricingOptionPartsFragmentDoc = gql`
    fragment PricingOptionParts on PricingOption {
  __typename
  optionKey
  label
  sublabel
  spec
  pricePerSqm
  heatPct
  noisePct
  tech {
    __typename
    composition
    spacerMm
    lowE
    acousticPVB
    tinted
    bestFor
    rwRating
    notes
  }
}
    `;
export const SettingsDocument = gql`
    query settings($relativePath: String!) {
  settings(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...SettingsParts
  }
}
    ${SettingsPartsFragmentDoc}`;
export const SettingsConnectionDocument = gql`
    query settingsConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: SettingsFilter) {
  settingsConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...SettingsParts
      }
    }
  }
}
    ${SettingsPartsFragmentDoc}`;
export const PageDocument = gql`
    query page($relativePath: String!) {
  page(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...PageParts
  }
}
    ${PagePartsFragmentDoc}`;
export const PageConnectionDocument = gql`
    query pageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: PageFilter) {
  pageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...PageParts
      }
    }
  }
}
    ${PagePartsFragmentDoc}`;
export const GalleryDocument = gql`
    query gallery($relativePath: String!) {
  gallery(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...GalleryParts
  }
}
    ${GalleryPartsFragmentDoc}`;
export const GalleryConnectionDocument = gql`
    query galleryConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: GalleryFilter) {
  galleryConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...GalleryParts
      }
    }
  }
}
    ${GalleryPartsFragmentDoc}`;
export const PricingOptionDocument = gql`
    query pricingOption($relativePath: String!) {
  pricingOption(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...PricingOptionParts
  }
}
    ${PricingOptionPartsFragmentDoc}`;
export const PricingOptionConnectionDocument = gql`
    query pricingOptionConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: PricingOptionFilter) {
  pricingOptionConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...PricingOptionParts
      }
    }
  }
}
    ${PricingOptionPartsFragmentDoc}`;
export function getSdk(requester) {
  return {
    settings(variables, options) {
      return requester(SettingsDocument, variables, options);
    },
    settingsConnection(variables, options) {
      return requester(SettingsConnectionDocument, variables, options);
    },
    page(variables, options) {
      return requester(PageDocument, variables, options);
    },
    pageConnection(variables, options) {
      return requester(PageConnectionDocument, variables, options);
    },
    gallery(variables, options) {
      return requester(GalleryDocument, variables, options);
    },
    galleryConnection(variables, options) {
      return requester(GalleryConnectionDocument, variables, options);
    },
    pricingOption(variables, options) {
      return requester(PricingOptionDocument, variables, options);
    },
    pricingOptionConnection(variables, options) {
      return requester(PricingOptionConnectionDocument, variables, options);
    }
  };
}
import { createClient } from "tinacms/dist/client";
const generateRequester = (client) => {
  const requester = async (doc, vars, options) => {
    let url = client.apiUrl;
    if (options?.branch) {
      const index = client.apiUrl.lastIndexOf("/");
      url = client.apiUrl.substring(0, index + 1) + options.branch;
    }
    const data = await client.request({
      query: doc,
      variables: vars,
      url
    }, options);
    return { data: data?.data, errors: data?.errors, query: doc, variables: vars || {} };
  };
  return requester;
};
export const ExperimentalGetTinaClient = () => getSdk(
  generateRequester(
    createClient({
      url: "https://content.tinajs.io/4.1/content/34e25a60-9430-43d9-bbb5-67ac6a1ddc46/github/main",
      queries
    })
  )
);
export const queries = (client) => {
  const requester = generateRequester(client);
  return getSdk(requester);
};
