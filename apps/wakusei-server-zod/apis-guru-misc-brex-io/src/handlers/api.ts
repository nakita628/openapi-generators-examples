import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV1CompanyAnnouncementId = os
  .route({
    method: 'GET',
    path: '/api/v1/company/announcement/{id}',
    tags: ['v1-company'],
    summary: 'Retrieves announcement data',
    description: 'Request full announcement data identified by announcement id',
    successDescription: 'List of announcements',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.array(
      z.object({
        countryCode: z.string().exactOptional(),
        id: z.string().exactOptional(),
        registrationNumber: z.string().exactOptional(),
        structured: z.string().exactOptional(),
        text: z.string().exactOptional(),
        time: z.iso.date().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyDeepsearchIsin = os
  .route({
    method: 'POST',
    path: '/api/v1/company/deepsearch/isin',
    tags: ['v1-company'],
    summary: 'Retrieves a list of stock exchange listings',
    description:
      'Lookup stock exchange listings identified by an ISIN (International Securities Identification Number) number. Search is forwarded to a provider.',
    successDescription: 'Result of a lookup by ISIN number',
  })
  .output(
    z.array(
      z.object({
        isin: z.string().exactOptional(),
        listings: z
          .array(
            z.object({
              additionalSecurityType: z.string().exactOptional(),
              exchCode: z.string().exactOptional(),
              identifier: z.string().exactOptional(),
              marketSector: z.string().exactOptional(),
              name: z.string().exactOptional(),
              securityDescription: z.string().exactOptional(),
              securityType: z.string().exactOptional(),
              shareClassId: z.string().exactOptional(),
              stockId: z.string().exactOptional(),
              symbol: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        validIsin: z.boolean().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyDeepsearchLeiNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/company/deepsearch/lei/{number}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of companies',
    description:
      'Lookup companies identified by a LEI (Legal Entity Identifier) number. Search is forwarded to a provider.',
    successDescription: 'Result of a lookup by LEI number',
  })
  .input(
    z.object({
      number: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      company: z
        .object({
          address: z.array(z.string()).exactOptional(),
          country: z.string(),
          dateOfIncorporation: z.string().exactOptional(),
          extraData: z.object({}).exactOptional(),
          formattedAddress: z.array(z.string()).exactOptional(),
          id: z.string(),
          legalForm: z.string().exactOptional(),
          managingDirectors: z.array(z.string()).exactOptional(),
          name: z.string(),
          registrationNumber: z.string(),
          requestTime: z.int().exactOptional(),
          secretaries: z.array(z.string()).exactOptional(),
          sicNaceCodes: z.array(z.string()).exactOptional(),
          status: z.string().exactOptional(),
        })
        .exactOptional(),
      current_page: z.int32().exactOptional(),
      isins: z.array(z.string()).exactOptional(),
      last_page: z.int32().exactOptional(),
      lei: z.string().exactOptional(),
      next_page: z.string().exactOptional(),
      total_num_isins: z.int32().exactOptional(),
      validLei: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyDeepsearchNameCountryName = os
  .route({
    method: 'GET',
    path: '/api/v1/company/deepsearch/name/{country}/{name}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of companies from the official business register',
    description:
      'Search for companies with a certain name. Search is forwarded to the respective business register of the country.',
  })
  .input(z.object({ country: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyDeepsearchNumberCountryNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/company/deepsearch/number/{country}/{number}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of companies from the official business register',
    description:
      'Search for companies with a certain register number. Search is forwarded to the respective business register of the country.',
  })
  .input(z.object({ country: z.string(), number: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyMonitoringChangeTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/company/monitoring/changeTypes',
    tags: ['v1-company'],
    summary: 'Get available ChangeTypes',
    description: 'Get current list of available ChangeTypes to subscribe to',
    successDescription: 'List of ChangeTypes',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyMonitoringList = os
  .route({
    method: 'GET',
    path: '/api/v1/company/monitoring/list',
    tags: ['v1-company'],
    summary: 'Retrieves a list of registered monitors',
    description: 'Query list of all registered monitors for logged in user',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyMonitoringListId = os
  .route({
    method: 'GET',
    path: '/api/v1/company/monitoring/list/{id}',
    tags: ['v1-company'],
    summary: 'Get monitor status for specific company id',
    description:
      'Query status of registered monitors for a specific company identified by a company id',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyMonitoringRegisterId = os
  .route({
    method: 'POST',
    path: '/api/v1/company/monitoring/register/{id}',
    tags: ['v1-company'],
    summary: 'Register a Company for monitoring',
    description:
      'Add a company to your perpetual monitoring list and register a callback URL to get monitoring alerts.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyMonitoringUnregisterId = os
  .route({
    method: 'POST',
    path: '/api/v1/company/monitoring/unregister/{id}',
    tags: ['v1-company'],
    summary: 'Deactivates an active notification',
    description: 'Deactivate a previously registered company monitor identified by the notifier id',
    successDescription: 'Empty response body',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyNotificationList = os
  .route({
    method: 'GET',
    path: '/api/v1/company/notification/list',
    tags: ['v1-company'],
    summary: 'Retrieves a list of registered notifications',
    description: 'Query list of registered callback URLs for logged in user',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyNotificationListId = os
  .route({
    method: 'GET',
    path: '/api/v1/company/notification/list/{id}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of registered notifications',
    description:
      'Query list of registered notifications for a specific company identified by a company id',
    successDescription: 'List of monitor webhooks',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.array(
      z.object({
        callbackCount: z.int32().exactOptional(),
        callbackUrl: z.string().exactOptional(),
        created: z
          .lazy(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          )
          .exactOptional(),
        monitorStatus: z.string().exactOptional(),
        notificationId: z.string().exactOptional(),
        subjectId: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyNotificationRegisterId = os
  .route({
    method: 'POST',
    path: '/api/v1/company/notification/register/{id}',
    tags: ['v1-company'],
    summary: 'Creates a new notification',
    description: 'Register a new callback URL to get notifications about companies.',
    successDescription: 'Successful webhook registration response',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ monitorStatus: z.string(), notificationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyNotificationUnregisterId = os
  .route({
    method: 'POST',
    path: '/api/v1/company/notification/unregister/{id}',
    tags: ['v1-company'],
    summary: 'Unregister a company from Monitoring',
    description: 'Deactivate a previously registered company monitor identified by the notifier id',
    successDescription: 'Empty response body',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanySearchNameCountryName = os
  .route({
    method: 'GET',
    path: '/api/v1/company/search/name/{country}/{name}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of companies from the KYC API company index',
    description: 'KYC API company index lookup for companies with a certain name in a country.',
    successDescription: 'List of companies',
  })
  .input(
    z.object({
      country: z.string(),
      name: z.string(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        address: z.array(z.string()).exactOptional(),
        country: z.string().exactOptional(),
        dateOfIncorporation: z.string().exactOptional(),
        extraData: z.object({}).exactOptional(),
        formattedAddress: z.array(z.string()).exactOptional(),
        id: z.string().exactOptional(),
        legalForm: z.string().exactOptional(),
        managingDirectors: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        registrationNumber: z.string().exactOptional(),
        requestTime: z.int().exactOptional(),
        secretaries: z.array(z.string()).exactOptional(),
        sicNaceCodes: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanySearchNumberCountryNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/company/search/number/{country}/{number}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of companies from the KYC API company index',
    description:
      'KYC API company index lookup for companies with a certain register number in a country.',
  })
  .input(
    z.object({
      country: z.string(),
      number: z.string(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanySearchCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/company/search/{country}',
    tags: ['v1-company'],
    summary: 'Retrieves a list of companies from the KYC API company index',
    description:
      'KYC API company index lookup by country and mixed parameters. This function requires a country code then a mixture of name',
  })
  .input(z.object({ country: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyIdAnnouncements = os
  .route({
    method: 'GET',
    path: '/api/v1/company/{id}/announcements',
    tags: ['v1-company'],
    summary: 'Retrieves company announcements',
    description:
      'Search announcements filed to the business register from a company identified by an id',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      data: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyIdSuperCountry = os
  .route({
    method: 'GET',
    path: '/api/v1/company/{id}/super/{country}',
    tags: ['v1-company'],
    summary: 'Retrieves structured data extracted from a company document',
    description: 'Request company superdata identified by company id',
  })
  .input(
    z.object({
      id: z.string(),
      country: z.string(),
      lang: z.enum(['', 'OG', 'EN']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyIdDataset = os
  .route({
    method: 'GET',
    path: '/api/v1/company/{id}/{dataset}',
    tags: ['v1-company'],
    summary: 'Retrieves company details',
    description:
      'Get company details by id. The level of details is defined by the dataset parameter',
  })
  .input(
    z.object({
      id: z.string(),
      dataset: z.enum(['', 'mini', 'master', 'full', 'refresh']),
      check_stock_listing: z.stringbool().exactOptional(),
      lang: z.enum(['', 'EN', 'ES', 'FR']).exactOptional(),
    }),
  )
  .output(
    z.lazy(
      () =>
        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EinVerificationBasicCheck = os
  .route({
    method: 'GET',
    path: '/api/v1/ein-verification/basic-check',
    tags: ['v1-ein-verification'],
    summary: 'Verifies an EIN number',
    description: 'Performs a basic verification check of a given EIN tax number.',
    successDescription: 'Result of a basic EIN number verification',
  })
  .input(z.object({ ein: z.string() }))
  .output(
    z.object({
      confidence_score: z.string(),
      confidence_score_explanation: z.string(),
      dba_score: z.string(),
      dba_score_explanation: z.string(),
      ein: z.string(),
      irs_score: z.string(),
      irs_score_explanation: z.string(),
      timestamp: z.number(),
      validationStatus: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EinVerificationComprehensiveCheck = os
  .route({
    method: 'GET',
    path: '/api/v1/ein-verification/comprehensive-check',
    tags: ['v1-ein-verification'],
    summary: 'Verifies EIN number and retrieves company data',
    description:
      'Comprehensive verification of a given EIN number. Additionally to the basic verification it will lookup company details',
    successDescription: 'Result of a comprehensive EIN number verification',
  })
  .input(z.object({ ein: z.string() }))
  .output(
    z.object({
      ein: z.string(),
      matched_ein_companies: z.lazy(
        () =>
          Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
      ),
      timestamp: z.number(),
      validationStatus: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EinVerificationLookup = os
  .route({
    method: 'GET',
    path: '/api/v1/ein-verification/lookup',
    tags: ['v1-ein-verification'],
    summary: 'Retrieves a list of EIN numbers',
    description: 'Lookup EIN number for a company by its company name',
    successDescription: 'Result of a EIN reverse lookup',
  })
  .input(
    z.object({
      name: z.string(),
      state: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      tight: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      matched_ein_companies: z
        .array(
          z.object({
            address: z.array(z.string()).exactOptional(),
            company_score: z.number().exactOptional(),
            company_score_explanation: z.string().exactOptional(),
            confidence_score: z.number().exactOptional(),
            confidence_score_explanation: z.string().exactOptional(),
            dba_score: z.string().exactOptional(),
            dba_score_explanation: z.string().exactOptional(),
            ein: z.string().exactOptional(),
            formattedAddress: z.array(z.string()).exactOptional(),
            irs_score: z.string().exactOptional(),
            irs_score_explanation: z.string().exactOptional(),
            name: z.string().exactOptional(),
            provided_status: z.string().exactOptional(),
            provided_status_explanation: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      searchterm_name: z.string(),
      searchterm_state: z.string(),
      searchterm_zip: z.string(),
      tight_search: z.boolean(),
      timestamp: z.number(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IbanVerificationCheckIban = os
  .route({
    method: 'POST',
    path: '/api/v1/iban-verification/check-iban',
    tags: ['v1-iban-verification'],
    summary: 'Checks validity of an IBAN number',
    description: 'Basic verification of an IBAN number validating its structure',
    successDescription: 'Denotes validity of checked IBAN',
  })
  .output(z.object({ valid: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IbanVerificationComprehensiveCheckIban = os
  .route({
    method: 'POST',
    path: '/api/v1/iban-verification/comprehensive-check-iban',
    tags: ['v1-iban-verification'],
    summary: 'Checks validity of an IBAN number',
    description:
      'Comprehensive verification of IBAN number using a service provider for verification',
    successDescription: 'Denotes validity of checked IBAN and provides comprehensive information',
  })
  .output(Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NifVerificationBasicCheckCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/nif-verification/basic-check/{country}',
    tags: ['v1-nif-verification'],
    summary: 'Verifies a NIF number',
    description:
      'Performs a basic verification check of a given NIF tax number against NIF.com. Optional parameters may be added to improve calculation of confidence score.',
    successDescription: 'Result of a basic NIF verification',
  })
  .input(z.object({ country: z.string() }))
  .output(
    z.object({
      companyName: z.string().exactOptional(),
      confidenceScore: z.number(),
      nifNumber: z.number(),
      validationStatus: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NifVerificationComprehensiveCheckCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/nif-verification/comprehensive-check/{country}',
    tags: ['v1-nif-verification'],
    summary: 'Verifies a NIF number and retrieves company data',
    description:
      'Comprehensive verification of given portuguese NIF number against NIF.com. Optional parameters may help to build a better confidence score. Additional company data will be provided.',
    successDescription: 'Result of a comprehensive NIF verification',
  })
  .input(z.object({ country: z.string() }))
  .output(
    z.object({
      activity: z.object({}).exactOptional(),
      address: z.string().exactOptional(),
      capital: z.number().exactOptional(),
      companyName: z.string().exactOptional(),
      confidenceScore: z.number(),
      currency: z.string().exactOptional(),
      email: z.string().exactOptional(),
      fax: z.string().exactOptional(),
      geo: z.string().exactOptional(),
      legalType: z.string().exactOptional(),
      nifNumber: z.number(),
      phone: z.string().exactOptional(),
      status: z.object({}).exactOptional(),
      validationStatus: z.boolean(),
      website: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PepsanctionMonitorList = os
  .route({
    method: 'GET',
    path: '/api/v1/pepsanction/monitor/list',
    tags: ['v1-pepsanction'],
    summary: 'Retrieves a list of monitor entries',
    description: 'Retrieve a list of all active Pep Sanction Report monitors for this account',
    successDescription: 'View Pep Sanction Report monitors',
  })
  .output(
    z.array(
      z.object({
        active: z.boolean().exactOptional(),
        caseId: z.string().exactOptional(),
        created: z
          .lazy(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          )
          .exactOptional(),
        identifier: z.string().exactOptional(),
        structured: z.string().exactOptional(),
        updated: z.string().exactOptional(),
        webhook: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PepsanctionMonitorUnregisterId = os
  .route({
    method: 'POST',
    path: '/api/v1/pepsanction/monitor/unregister/{id}',
    tags: ['v1-pepsanction'],
    summary: 'Deactive a pep sanction monitor',
    description: 'Unregister a previously created Pep Sanction Report Monitor',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PepsanctionMonitorUpdateId = os
  .route({
    method: 'POST',
    path: '/api/v1/pepsanction/monitor/update/{id}',
    tags: ['v1-pepsanction'],
    summary: 'Update details of active Pep Sanction monitor',
    description: 'Update the webhook URL of an active Pep Sanction Report Monitor',
    successDescription: 'View a monitor for a Pep Sanction Report',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      active: z.boolean().exactOptional(),
      caseId: z.string().exactOptional(),
      created: z
        .lazy(
          () =>
            Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
        )
        .exactOptional(),
      identifier: z.string().exactOptional(),
      structured: z.string().exactOptional(),
      updated: z.string().exactOptional(),
      webhook: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PepsanctionOrderTypeSearch = os
  .route({
    method: 'POST',
    path: '/api/v1/pepsanction/order/{type}/{search}',
    tags: ['v1-pepsanction'],
    summary: 'Orders a new Pep Sanction Check Report',
    description:
      'Order a new Pep Sanction Check by providing either a business or person name with some additional optional parameters.',
  })
  .input(z.object({ type: z.enum(['', 'B', 'P']), search: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PepsanctionRetrieveId = os
  .route({
    method: 'GET',
    path: '/api/v1/pepsanction/retrieve/{id}',
    tags: ['v1-pepsanction'],
    summary: 'Returns a json or pdf report',
    description:
      'Retrieve a completed Pep Sanction check structured or in pdf depending on given accept header',
    successDescription: 'Result of a PEP and sanctions list check',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      listsChecked: z.string(),
      results: z
        .object({
          Excerpts: z.string().exactOptional(),
          ResultsURL: z.string().exactOptional(),
          SearchType: z.string().exactOptional(),
          SourceAgency: z.string().exactOptional(),
          SourceEntity: z.string().exactOptional(),
          SourceID: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          SourceName: z.string().exactOptional(),
          SourceType: z.string().exactOptional(),
        })
        .exactOptional(),
      search: z.string(),
      status: z.string(),
      timestamp: z.lazy(
        () =>
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      ),
      type: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductAvailabilitySkuSubjectId = os
  .route({
    method: 'GET',
    path: '/api/v1/product/availability/{sku}/{subjectId}',
    tags: ['v1-product'],
    summary: 'Retrieves a document availability result',
    description:
      'Check availability and valid options for a particular product for a particular company identfied by its id',
    successDescription: 'Product details',
  })
  .input(z.object({ sku: z.string(), subjectId: z.string() }))
  .output(
    z.object({
      availability: z.string(),
      category: z.string(),
      countryCode: z.string(),
      description: z.string(),
      hasOptions: z.boolean(),
      options: z.array(z.string()),
      price: z.float32(),
      provider: z.string(),
      sku: z.string(),
      type: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductCatalogCountry = os
  .route({
    method: 'GET',
    path: '/api/v1/product/catalog/{country}',
    tags: ['v1-product'],
    summary: 'Returns a catalog of products',
    description:
      'Returns a catalog of purchasable products available with some metadata for a particular country',
    successDescription: 'Product with details like URI to purchase it',
  })
  .input(z.object({ country: z.string() }))
  .output(
    z.object({
      countryCode: z.string().exactOptional(),
      description: z.string().exactOptional(),
      form: z.string().exactOptional(),
      method: z.string().exactOptional(),
      name: z.string().exactOptional(),
      price: z.float32().exactOptional(),
      sku: z.string().exactOptional(),
      url: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductNotifierNotifierId = os
  .route({
    method: 'GET',
    path: '/api/v1/product/notifier/{notifierId}',
    tags: ['v1-product'],
    summary: 'Returns metadata for a notifier',
    description:
      'Queries and returns all metadata associated with a notifier identified by its notifer id',
  })
  .input(z.object({ notifierId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductNotifierOrderIdTypeUri = os
  .route({
    method: 'POST',
    path: '/api/v1/product/notifier/{orderId}/{type}/{uri}',
    tags: ['v1-product'],
    summary: 'Creates a notifier for an order',
    description: 'Create a notifier for a particular order. Parameters can be supplied in the path',
    successDescription: 'Details of configured product order notification',
  })
  .input(z.object({ orderId: z.string(), type: z.string(), uri: z.string() }))
  .output(
    z.object({
      callback: z.string(),
      identity: z.string().exactOptional(),
      lastCallTime: z.lazy(
        () =>
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      ),
      lastResponseCode: z.int(),
      notifierType: z.string(),
      productOrderIdentity: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductOrderConcierge = os
  .route({
    method: 'POST',
    path: '/api/v1/product/order/concierge',
    tags: ['v1-product'],
    summary: 'Places a concierge order',
    description: 'Place an order for a concierge product',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductOrderUbo = os
  .route({
    method: 'POST',
    path: '/api/v1/product/order/ubo',
    tags: ['v1-product'],
    summary: 'Places a UBO order',
    description: 'Place an order for a UBO (ultimate beneficial owner) discovery report',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductOrderSkuOptionSubjectId = os
  .route({
    method: 'POST',
    path: '/api/v1/product/order/{sku}/{option}/{subjectId}',
    tags: ['v1-product'],
    summary: 'Places a product order',
    description:
      'Place an order for a particular product identified by its SKU with a particular option for a particular company identified by its id',
  })
  .input(z.object({ sku: z.string(), option: z.string(), subjectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductOrderSkuSubjectId = os
  .route({
    method: 'POST',
    path: '/api/v1/product/order/{sku}/{subjectId}',
    tags: ['v1-product'],
    summary: 'Places a product order',
    description:
      'Place an order for a particular product identified by its SKU for a particular company identified by its id',
    successDescription: 'Product order details',
  })
  .input(z.object({ sku: z.string(), subjectId: z.string() }))
  .output(
    z.object({
      identity: z.string(),
      option: z.string(),
      ordered: z.lazy(
        () =>
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      ),
      owner: z.string(),
      price: z.float32(),
      sku: z.string(),
      status: z.string(),
      subjectId: z.string(),
      subjectValue: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductSearchSubjectId = os
  .route({
    method: 'GET',
    path: '/api/v1/product/search/{subjectId}',
    tags: ['v1-product'],
    summary: 'Returns a list of products',
    description: 'Search for possible products for a particular company identified by its id',
    successDescription: 'List of products',
  })
  .input(z.object({ subjectId: z.string() }))
  .output(
    z.array(
      z.object({
        availability: z.string().exactOptional(),
        category: z.string().exactOptional(),
        countryCode: z.string().exactOptional(),
        description: z.string().exactOptional(),
        hasOptions: z.boolean().exactOptional(),
        options: z.array(z.string()).exactOptional(),
        price: z.float32().exactOptional(),
        provider: z.string().exactOptional(),
        sku: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductStatusOrderId = os
  .route({
    method: 'GET',
    path: '/api/v1/product/status/{orderId}',
    tags: ['v1-product'],
    summary: 'Returns metadata for a order',
    description: 'Retrieve the current status of an order identified by its order id',
  })
  .input(z.object({ orderId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductUpdateActionOrderId = os
  .route({
    method: 'POST',
    path: '/api/v1/product/update/{action}/{orderId}',
    tags: ['v1-product'],
    summary: 'Updates metadata of an order',
    description: 'Update an existing order identified by its order id',
  })
  .input(z.object({ action: z.string(), orderId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductOrderId = os
  .route({
    method: 'GET',
    path: '/api/v1/product/{orderId}',
    tags: ['v1-product'],
    summary: 'Retrieves the result of an order',
    description:
      'Retrieves the document or structured data associated with a completed order identified with its order id',
    successDescription: 'Details for retrieval of a delivered product',
  })
  .input(z.object({ orderId: z.string() }))
  .output(
    z.xor([
      z.object({
        childOrders: z.array(z.string()).exactOptional(),
        data: z.string().exactOptional(),
        mimeType: z.string(),
        productOrderId: z.string(),
        uri: z.string(),
      }),
      z.object({
        data: z.object({}),
        mimeType: z.string(),
        productOrderId: z.string(),
        uri: z.string(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemCountries = os
  .route({
    method: 'GET',
    path: '/api/v1/system/countries',
    tags: ['v1-system'],
    summary: 'Returns a list of countries',
    description: 'Retrieve the list of all currently enabled countries',
    successDescription: 'List of countries',
  })
  .output(
    z.array(
      z.object({
        country_code: z.string().exactOptional(),
        country_name: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemHealth = os
  .route({
    method: 'GET',
    path: '/api/v1/system/health',
    tags: ['v1-system'],
    summary: 'Returns the health information for the official business registers based on usage.',
    description:
      'Returns the health information for the official business registers based on usage.',
    successDescription: 'List of the commercial registers and their health data',
  })
  .output(
    z.array(z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemPricelist = os
  .route({
    method: 'GET',
    path: '/api/v1/system/pricelist',
    tags: ['v1-system'],
    summary: 'Returns a list of products with prices',
    description: 'Retrieve pricing rules for your subscription plan',
    successDescription: 'List of pricing rules',
  })
  .output(
    z.array(
      z.object({
        cost_per_unit: z.string().exactOptional(),
        max: z.string().exactOptional(),
        metric_id: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sku: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TinVerificationBasicCheck = os
  .route({
    method: 'GET',
    path: '/api/v1/tin-verification/basic-check',
    tags: ['v1-tin-verification'],
    summary: 'Verifies a TIN number',
    description: 'Performs a basic verification check of a given TIN number and name.',
    successDescription: 'Result of a basic TIN number check with company name',
  })
  .input(z.object({ tin: z.string(), name: z.string() }))
  .output(
    z.object({
      matchStatus: z.string(),
      name: z.string(),
      possibleMatch: z.string(),
      tin: z.string(),
      validationStatus: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TinVerificationComprehensiveCheck = os
  .route({
    method: 'GET',
    path: '/api/v1/tin-verification/comprehensive-check',
    tags: ['v1-tin-verification'],
    summary: 'EIN Name Lookup with TIN number and retrieves company data',
    description:
      'Performs an EIN name match using provided TIN Number. Additionally to the name lookup it will lookup company details',
    successDescription:
      'Result of a basic TIN number check with company name and the list of matched companies',
  })
  .input(
    z.object({
      tin: z.string(),
      name: z.string(),
      threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(
    z.object({
      einResult: z.string(),
      matchedCompanies:
        Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
      tinResult: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TinVerificationNameLookup = os
  .route({
    method: 'GET',
    path: '/api/v1/tin-verification/name-lookup',
    tags: ['v1-tin-verification'],
    summary: 'EIN Name Lookup with TIN number',
    description: 'Performs an EIN name match using provided TIN Number',
    successDescription: 'Result of a EIN name lookup with TIN number',
  })
  .input(z.object({ tin: z.string() }))
  .output(z.object({ matchStatus: z.string(), possibleMatch: z.string(), tin: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VatVerificationBasicCheckCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/vat-verification/basic-check/{country}',
    tags: ['v1-vat-verification'],
    summary: 'Returns a verification result',
    description:
      'Basic verification of given VAT number against VIES. Optional parameters may help to build a better confidence score.',
    successDescription: 'Denotes validity of checked VAT',
  })
  .input(z.object({ country: z.string() }))
  .output(
    z.object({
      candidate: z
        .array(
          z.lazy(
            () =>
              Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
          ),
        )
        .exactOptional(),
      company: z
        .lazy(
          () =>
            Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
        )
        .exactOptional(),
      confidenceScore: z.number(),
      validationStatus: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VatVerificationComprehensiveCheckCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/vat-verification/comprehensive-check/{country}',
    tags: ['v1-vat-verification'],
    summary: 'Returns a verification result and company data',
    description:
      'Extended verification of given VAT number against VIES. Optional parameters may help to build a better confidence score.',
  })
  .input(z.object({ country: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VatVerificationLeveltwoCheckCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/vat-verification/leveltwo-check/{country}',
    tags: ['v1-vat-verification'],
    summary: 'Returns a level two verification result',
    description:
      'Second Level Verification of VAT number against BMF Austria. Optional confirmation parameter can be provided to order a Confirmation Report.',
    successDescription: 'Denotes second level validity result of checked VAT',
  })
  .input(z.object({ country: z.string() }))
  .output(
    z.object({
      address: z.string().exactOptional(),
      confirmation: z.string().exactOptional(),
      level: z.string(),
      name: z.string().exactOptional(),
      validationStatus: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VatVerificationLookupCountry = os
  .route({
    method: 'POST',
    path: '/api/v1/vat-verification/lookup/{country}',
    tags: ['v1-vat-verification'],
    summary: 'Returns a list of vat numbers with additional data',
    description:
      'Reverse VAT Lookup: Search for companies and their VAT numbers by company name. Search is forwarded to a provider.',
    successDescription: 'Result of a VAT number reverse Lookup',
  })
  .input(z.object({ country: z.string() }))
  .output(
    z
      .looseObject({
        matches: z
          .array(
            z.object({
              company: z
                .lazy(
                  () =>
                    Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                )
                .exactOptional(),
              vat: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        searchterm_address: z.string().exactOptional(),
        searchterm_country: z.string().exactOptional(),
        searchterm_name: z.string().exactOptional(),
        timestamp: z.int32().exactOptional(),
      })
      .refine((val) => ['validationStatus', 'level'].every((key) => key in val)),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
