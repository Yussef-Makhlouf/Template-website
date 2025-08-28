

interface Dictionary {
  navigation: {
    home: string
    about: string
    whyUs: string
    services: string
    library: string
    bookConsultation: string
    career: string
    contact: string
  }
  home: {
    hero: {
      title: string
      subtitle: string
      cta: string
    }
  }
  about: {
    title: string
    description: string
    vision: {
      title: string
      content: string
    }
    mission: {
      title: string
      content: string
    }
    goal: {
      title: string
      content: string
    }
    values: {
      title: string
      items: {
        integrity: string
        quality: string
        attention: string
        commitment: string
      }
    }
    pricing: {
      title: string
      content: string
    }
    ceo: {
      title: string
      content: string
      name: string
      position: string
    }
  }
  whyUs: {
    title: string
    content: string
  }
  services: {
    title: string
    subtitle: string
    items: {
      bookkeeping: {
        title: string
        description: string
        items: string[]
      }
      financialSupervision: {
        title: string
        description: string
        items: string[]
      }
      virtualCFO: {
        title: string
        description: string
      }
      dueDiligence: {
        title: string
        description: string
      }
      zakatTax: {
        title: string
        description: string
      }
      managementConsulting: {
        title: string
        description: string
      }
      mergersAcquisitions: {
        title: string
        description: string
      }
      financialAdvisory: {
        title: string
        description: string
      }
      familyOffice: {
        title: string
        description: string
      }
      erpImplementation: {
        title: string
        description: string
      }
      feasibilityStudy: {
        title: string
        description: string
      }
      loans: {
        title: string
        description: string
      }
      landAllocation: {
        title: string
        description: string
      }
      financialValuations: {
        title: string
        description: string
      }
      financialModelling: {
        title: string
      }
      internalControls: {
        title: string
      }
      budgeting: {
        title: string
      }
      compliance: {
        title: string
      }
      digitalTransformation: {
        title: string
      }
    }
  }
  career: {
    title: string
    description: string
    email: string
    training: {
      title: string
      description: string
    }
    team: {
      title: string
      description: string
      ceo: {
        name: string
        title: string
        qualifications: string[]
      }
    }
  }
  contact: {
    title: string
    subtitle: string
    address: string
    email: string
    phone: string
    mobile: string
    hours: string
    days: string
    form: {
      firstName: string
      lastName: string
      email: string
      mobile: string
      message: string
      submit: string
    }
  }
  consultation: {
    title: string
    subtitle: string
    free: {
      title: string
      description: string
      duration: string
      price: string
    }
    bookNow: string
  }
  common: {
    readMore: string
    learnMore: string
    contactUs: string
    bookConsultation: string
  }
}

const dictionaries: Record<string, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  ar: () => import("./dictionaries/ar.json").then((module) => module.default),
}

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  return (dictionaries[locale] || dictionaries.en)()
}
