import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1CompanyAnnouncementId = os
  .route({
    method: 'GET',
    path: '/api/v1/company/announcement/{id}',
    tags: ['v1-company'],
    summary: 'Retrieves announcement data',
    description: 'Request full announcement data identified by announcement id',
    successDescription: 'List of announcements',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          countryCode: v.string(),
          id: v.string(),
          registrationNumber: v.string(),
          structured: v.string(),
          text: v.string(),
          time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          type: v.string(),
        }),
      ),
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
    v.array(
      v.partial(
        v.object({
          isin: v.string(),
          listings: v.array(
            v.partial(
              v.object({
                additionalSecurityType: v.string(),
                exchCode: v.string(),
                identifier: v.string(),
                marketSector: v.string(),
                name: v.string(),
                securityDescription: v.string(),
                securityType: v.string(),
                shareClassId: v.string(),
                stockId: v.string(),
                symbol: v.string(),
              }),
            ),
          ),
          validIsin: v.boolean(),
        }),
      ),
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
    v.object({
      number: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        company: v.object({
          address: v.optional(v.array(v.string())),
          country: v.string(),
          dateOfIncorporation: v.optional(v.string()),
          extraData: v.optional(v.object({})),
          formattedAddress: v.optional(v.array(v.string())),
          id: v.string(),
          legalForm: v.optional(v.string()),
          managingDirectors: v.optional(v.array(v.string())),
          name: v.string(),
          registrationNumber: v.string(),
          requestTime: v.optional(v.pipe(v.number(), v.integer())),
          secretaries: v.optional(v.array(v.string())),
          sicNaceCodes: v.optional(v.array(v.string())),
          status: v.optional(v.string()),
        }),
        current_page: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        isins: v.array(v.string()),
        last_page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        lei: v.string(),
        next_page: v.string(),
        total_num_isins: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        validLei: v.boolean(),
      }),
    ),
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
  .input(v.object({ country: v.string(), name: v.string() }))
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
  .input(v.object({ country: v.string(), number: v.string() }))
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
  .output(v.array(v.string()))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          callbackCount: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          callbackUrl: v.string(),
          created: v.lazy(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          ),
          monitorStatus: v.string(),
          notificationId: v.string(),
          subjectId: v.string(),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ monitorStatus: v.string(), notificationId: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      country: v.string(),
      name: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          address: v.array(v.string()),
          country: v.string(),
          dateOfIncorporation: v.string(),
          extraData: v.object({}),
          formattedAddress: v.array(v.string()),
          id: v.string(),
          legalForm: v.string(),
          managingDirectors: v.array(v.string()),
          name: v.string(),
          registrationNumber: v.string(),
          requestTime: v.pipe(v.number(), v.integer()),
          secretaries: v.array(v.string()),
          sicNaceCodes: v.array(v.string()),
          status: v.string(),
        }),
      ),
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
    v.object({
      country: v.string(),
      number: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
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
  .input(v.object({ country: v.string() }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      id: v.string(),
      country: v.string(),
      lang: v.optional(v.picklist(['', 'OG', 'EN'])),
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
    v.object({
      id: v.string(),
      dataset: v.picklist(['', 'mini', 'master', 'full', 'refresh']),
      check_stock_listing: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      lang: v.optional(v.picklist(['', 'EN', 'ES', 'FR'])),
    }),
  )
  .output(
    v.lazy(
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
  .input(v.object({ ein: v.string() }))
  .output(
    v.object({
      confidence_score: v.string(),
      confidence_score_explanation: v.string(),
      dba_score: v.string(),
      dba_score_explanation: v.string(),
      ein: v.string(),
      irs_score: v.string(),
      irs_score_explanation: v.string(),
      timestamp: v.number(),
      validationStatus: v.boolean(),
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
  .input(v.object({ ein: v.string() }))
  .output(
    v.object({
      ein: v.string(),
      matched_ein_companies: v.lazy(
        () =>
          Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
      ),
      timestamp: v.number(),
      validationStatus: v.boolean(),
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
    v.object({
      name: v.string(),
      state: v.optional(v.string()),
      zip: v.optional(v.string()),
      tight: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({
      matched_ein_companies: v.optional(
        v.array(
          v.partial(
            v.object({
              address: v.array(v.string()),
              company_score: v.number(),
              company_score_explanation: v.string(),
              confidence_score: v.number(),
              confidence_score_explanation: v.string(),
              dba_score: v.string(),
              dba_score_explanation: v.string(),
              ein: v.string(),
              formattedAddress: v.array(v.string()),
              irs_score: v.string(),
              irs_score_explanation: v.string(),
              name: v.string(),
              provided_status: v.string(),
              provided_status_explanation: v.string(),
            }),
          ),
        ),
      ),
      searchterm_name: v.string(),
      searchterm_state: v.string(),
      searchterm_zip: v.string(),
      tight_search: v.boolean(),
      timestamp: v.number(),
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
  .output(v.object({ valid: v.boolean() }))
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
  .input(v.object({ country: v.string() }))
  .output(
    v.object({
      companyName: v.optional(v.string()),
      confidenceScore: v.number(),
      nifNumber: v.number(),
      validationStatus: v.boolean(),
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
  .input(v.object({ country: v.string() }))
  .output(
    v.object({
      activity: v.optional(v.object({})),
      address: v.optional(v.string()),
      capital: v.optional(v.number()),
      companyName: v.optional(v.string()),
      confidenceScore: v.number(),
      currency: v.optional(v.string()),
      email: v.optional(v.string()),
      fax: v.optional(v.string()),
      geo: v.optional(v.string()),
      legalType: v.optional(v.string()),
      nifNumber: v.number(),
      phone: v.optional(v.string()),
      status: v.optional(v.object({})),
      validationStatus: v.boolean(),
      website: v.optional(v.string()),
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
    v.array(
      v.partial(
        v.object({
          active: v.boolean(),
          caseId: v.string(),
          created: v.lazy(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          ),
          identifier: v.string(),
          structured: v.string(),
          updated: v.string(),
          webhook: v.string(),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        active: v.boolean(),
        caseId: v.string(),
        created: v.lazy(
          () =>
            Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
        ),
        identifier: v.string(),
        structured: v.string(),
        updated: v.string(),
        webhook: v.string(),
      }),
    ),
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
  .input(v.object({ type: v.picklist(['', 'B', 'P']), search: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      listsChecked: v.string(),
      results: v.optional(
        v.partial(
          v.object({
            Excerpts: v.string(),
            ResultsURL: v.string(),
            SearchType: v.string(),
            SourceAgency: v.string(),
            SourceEntity: v.string(),
            SourceID: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            SourceName: v.string(),
            SourceType: v.string(),
          }),
        ),
      ),
      search: v.string(),
      status: v.string(),
      timestamp: v.lazy(
        () =>
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      ),
      type: v.string(),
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
  .input(v.object({ sku: v.string(), subjectId: v.string() }))
  .output(
    v.object({
      availability: v.string(),
      category: v.string(),
      countryCode: v.string(),
      description: v.string(),
      hasOptions: v.boolean(),
      options: v.array(v.string()),
      price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      provider: v.string(),
      sku: v.string(),
      type: v.string(),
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
  .input(v.object({ country: v.string() }))
  .output(
    v.object({
      countryCode: v.optional(v.string()),
      description: v.optional(v.string()),
      form: v.optional(v.string()),
      method: v.optional(v.string()),
      name: v.optional(v.string()),
      price: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      sku: v.optional(v.string()),
      url: v.string(),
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
  .input(v.object({ notifierId: v.string() }))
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
  .input(v.object({ orderId: v.string(), type: v.string(), uri: v.string() }))
  .output(
    v.object({
      callback: v.string(),
      identity: v.optional(v.string()),
      lastCallTime: v.lazy(
        () =>
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      ),
      lastResponseCode: v.pipe(v.number(), v.integer()),
      notifierType: v.string(),
      productOrderIdentity: v.string(),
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
  .input(v.object({ sku: v.string(), option: v.string(), subjectId: v.string() }))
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
  .input(v.object({ sku: v.string(), subjectId: v.string() }))
  .output(
    v.object({
      identity: v.string(),
      option: v.string(),
      ordered: v.lazy(
        () =>
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      ),
      owner: v.string(),
      price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      sku: v.string(),
      status: v.string(),
      subjectId: v.string(),
      subjectValue: v.string(),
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
  .input(v.object({ subjectId: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          availability: v.string(),
          category: v.string(),
          countryCode: v.string(),
          description: v.string(),
          hasOptions: v.boolean(),
          options: v.array(v.string()),
          price: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          provider: v.string(),
          sku: v.string(),
          type: v.string(),
        }),
      ),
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
  .input(v.object({ orderId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductUpdateActionOrderId = os
  .route({
    method: 'POST',
    path: '/api/v1/product/update/{action}/{orderId}',
    tags: ['v1-product'],
    summary: 'Updates metadata of an order',
    description: 'Update an existing order identified by its order id',
  })
  .input(v.object({ action: v.string(), orderId: v.string() }))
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
  .input(v.object({ orderId: v.string() }))
  .output(
    v.union([
      v.object({
        childOrders: v.optional(v.array(v.string())),
        data: v.optional(v.string()),
        mimeType: v.string(),
        productOrderId: v.string(),
        uri: v.string(),
      }),
      v.object({
        data: v.object({}),
        mimeType: v.string(),
        productOrderId: v.string(),
        uri: v.string(),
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
  .output(v.array(v.partial(v.object({ country_code: v.string(), country_name: v.string() }))))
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
  .output(v.array(v.partial(v.object({ name: v.string(), status: v.string() }))))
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
    v.array(
      v.partial(
        v.object({
          cost_per_unit: v.string(),
          max: v.string(),
          metric_id: v.string(),
          min: v.string(),
          sku: v.string(),
        }),
      ),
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
  .input(v.object({ tin: v.string(), name: v.string() }))
  .output(
    v.object({
      matchStatus: v.string(),
      name: v.string(),
      possibleMatch: v.string(),
      tin: v.string(),
      validationStatus: v.string(),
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
    v.object({
      tin: v.string(),
      name: v.string(),
      threshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(
    v.object({
      einResult: v.string(),
      matchedCompanies:
        Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
      tinResult: v.string(),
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
  .input(v.object({ tin: v.string() }))
  .output(v.object({ matchStatus: v.string(), possibleMatch: v.string(), tin: v.string() }))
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
  .input(v.object({ country: v.string() }))
  .output(
    v.object({
      candidate: v.optional(
        v.array(
          v.lazy(
            () =>
              Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
          ),
        ),
      ),
      company: v.optional(
        v.lazy(
          () =>
            Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
        ),
      ),
      confidenceScore: v.number(),
      validationStatus: v.boolean(),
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
  .input(v.object({ country: v.string() }))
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
  .input(v.object({ country: v.string() }))
  .output(
    v.object({
      address: v.optional(v.string()),
      confirmation: v.optional(v.string()),
      level: v.string(),
      name: v.optional(v.string()),
      validationStatus: v.boolean(),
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
  .input(v.object({ country: v.string() }))
  .output(
    v.pipe(
      v.looseObject({
        matches: v.optional(
          v.array(
            v.partial(
              v.object({
                company: v.lazy(
                  () =>
                    Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                ),
                vat: v.string(),
              }),
            ),
          ),
        ),
        searchterm_address: v.optional(v.string()),
        searchterm_country: v.optional(v.string()),
        searchterm_name: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
      v.check((input) => ['validationStatus', 'level'].every((key) => key in input)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
