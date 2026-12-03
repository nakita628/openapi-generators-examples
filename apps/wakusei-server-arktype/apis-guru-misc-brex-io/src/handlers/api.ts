import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1CompanyAnnouncementId = os
  .route({
    method: 'GET',
    path: '/api/v1/company/announcement/{id}',
    tags: ['v1-company'],
    summary: 'Retrieves announcement data',
    description: 'Request full announcement data identified by announcement id',
    successDescription: 'List of announcements',
  })
  .input(type({ id: type('string') }))
  .output(
    type(
      type({
        'countryCode?': 'string',
        'id?': 'string',
        'registrationNumber?': 'string',
        'structured?': 'string',
        'text?': 'string',
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': 'string',
      }),
    ).array(),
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
    type(
      type({
        'isin?': 'string',
        'listings?': type(
          type({
            'additionalSecurityType?': 'string',
            'exchCode?': 'string',
            'identifier?': 'string',
            'marketSector?': 'string',
            'name?': 'string',
            'securityDescription?': 'string',
            'securityType?': 'string',
            'shareClassId?': 'string',
            'stockId?': 'string',
            'symbol?': 'string',
          }),
        ).array(),
        'validIsin?': 'boolean',
      }),
    ).array(),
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
    type({
      number: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(
    type({
      'company?': type({
        'address?': 'string[]',
        country: 'string',
        'dateOfIncorporation?': 'string',
        'extraData?': type({}),
        'formattedAddress?': 'string[]',
        id: 'string',
        'legalForm?': 'string',
        'managingDirectors?': 'string[]',
        name: 'string',
        registrationNumber: 'string',
        'requestTime?': 'number.integer',
        'secretaries?': 'string[]',
        'sicNaceCodes?': 'string[]',
        'status?': 'string',
      }),
      'current_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'isins?': 'string[]',
      'last_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'lei?': 'string',
      'next_page?': 'string',
      'total_num_isins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'validLei?': 'boolean',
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
  .input(type({ country: type('string'), name: type('string') }))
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
  .input(type({ country: type('string'), number: type('string') }))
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
  .output(type('string[]'))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(
    type(
      type({
        'callbackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'callbackUrl?': 'string',
        'created?':
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
        'monitorStatus?': 'string',
        'notificationId?': 'string',
        'subjectId?': 'string',
      }),
    ).array(),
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
  .input(type({ id: type('string') }))
  .output(type({ monitorStatus: 'string', notificationId: 'string' }))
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
  .input(type({ id: type('string') }))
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
    type({
      country: type('string'),
      name: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type(
      type({
        'address?': 'string[]',
        'country?': 'string',
        'dateOfIncorporation?': 'string',
        'extraData?': type({}),
        'formattedAddress?': 'string[]',
        'id?': 'string',
        'legalForm?': 'string',
        'managingDirectors?': 'string[]',
        'name?': 'string',
        'registrationNumber?': 'string',
        'requestTime?': 'number.integer',
        'secretaries?': 'string[]',
        'sicNaceCodes?': 'string[]',
        'status?': 'string',
      }),
    ).array(),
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
    type({
      country: type('string'),
      number: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
  .input(type({ country: type('string') }))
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
    type({
      id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: type('string'), country: type('string'), 'lang?': type("'' | 'OG' | 'EN'") }))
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
    type({
      id: type('string'),
      dataset: type("'' | 'mini' | 'master' | 'full' | 'refresh'"),
      'check_stock_listing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang?': type("'' | 'EN' | 'ES' | 'FR'"),
    }),
  )
  .output(
    Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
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
  .input(type({ ein: type('string') }))
  .output(
    type({
      confidence_score: 'string',
      confidence_score_explanation: 'string',
      dba_score: 'string',
      dba_score_explanation: 'string',
      ein: 'string',
      irs_score: 'string',
      irs_score_explanation: 'string',
      timestamp: 'number',
      validationStatus: 'boolean',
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
  .input(type({ ein: type('string') }))
  .output(
    type({
      ein: 'string',
      matched_ein_companies:
        Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
      timestamp: 'number',
      validationStatus: 'boolean',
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
    type({
      name: type('string'),
      'state?': type('string'),
      'zip?': type('string'),
      'tight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'matched_ein_companies?': type(
        type({
          'address?': 'string[]',
          'company_score?': 'number',
          'company_score_explanation?': 'string',
          'confidence_score?': 'number',
          'confidence_score_explanation?': 'string',
          'dba_score?': 'string',
          'dba_score_explanation?': 'string',
          'ein?': 'string',
          'formattedAddress?': 'string[]',
          'irs_score?': 'string',
          'irs_score_explanation?': 'string',
          'name?': 'string',
          'provided_status?': 'string',
          'provided_status_explanation?': 'string',
        }),
      ).array(),
      searchterm_name: 'string',
      searchterm_state: 'string',
      searchterm_zip: 'string',
      tight_search: 'boolean',
      timestamp: 'number',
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
  .output(type({ valid: 'boolean' }))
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
  .input(type({ country: type('string') }))
  .output(
    type({
      'companyName?': 'string',
      confidenceScore: 'number',
      nifNumber: 'number',
      validationStatus: 'boolean',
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
  .input(type({ country: type('string') }))
  .output(
    type({
      'activity?': type({}),
      'address?': 'string',
      'capital?': 'number',
      'companyName?': 'string',
      confidenceScore: 'number',
      'currency?': 'string',
      'email?': 'string',
      'fax?': 'string',
      'geo?': 'string',
      'legalType?': 'string',
      nifNumber: 'number',
      'phone?': 'string',
      'status?': type({}),
      validationStatus: 'boolean',
      'website?': 'string',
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
    type(
      type({
        'active?': 'boolean',
        'caseId?': 'string',
        'created?':
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
        'identifier?': 'string',
        'structured?': 'string',
        'updated?': 'string',
        'webhook?': 'string',
      }),
    ).array(),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(
    type({
      'active?': 'boolean',
      'caseId?': 'string',
      'created?':
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      'identifier?': 'string',
      'structured?': 'string',
      'updated?': 'string',
      'webhook?': 'string',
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
  .input(type({ type: type("'' | 'B' | 'P'"), search: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(
    type({
      listsChecked: 'string',
      'results?': type({
        'Excerpts?': 'string',
        'ResultsURL?': 'string',
        'SearchType?': 'string',
        'SourceAgency?': 'string',
        'SourceEntity?': 'string',
        'SourceID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'SourceName?': 'string',
        'SourceType?': 'string',
      }),
      search: 'string',
      status: 'string',
      timestamp:
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      type: 'string',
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
  .input(type({ sku: type('string'), subjectId: type('string') }))
  .output(
    type({
      availability: 'string',
      category: 'string',
      countryCode: 'string',
      description: 'string',
      hasOptions: 'boolean',
      options: 'string[]',
      price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      provider: 'string',
      sku: 'string',
      type: 'string',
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
  .input(type({ country: type('string') }))
  .output(
    type({
      'countryCode?': 'string',
      'description?': 'string',
      'form?': 'string',
      'method?': 'string',
      'name?': 'string',
      'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'sku?': 'string',
      url: 'string',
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
  .input(type({ notifierId: type('string') }))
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
  .input(type({ orderId: type('string'), type: type('string'), uri: type('string') }))
  .output(
    type({
      callback: 'string',
      'identity?': 'string',
      lastCallTime:
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      lastResponseCode: 'number.integer',
      notifierType: 'string',
      productOrderIdentity: 'string',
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
  .input(type({ sku: type('string'), option: type('string'), subjectId: type('string') }))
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
  .input(type({ sku: type('string'), subjectId: type('string') }))
  .output(
    type({
      identity: 'string',
      option: 'string',
      ordered:
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      owner: 'string',
      price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      sku: 'string',
      status: 'string',
      subjectId: 'string',
      subjectValue: 'string',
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
  .input(type({ subjectId: type('string') }))
  .output(
    type(
      type({
        'availability?': 'string',
        'category?': 'string',
        'countryCode?': 'string',
        'description?': 'string',
        'hasOptions?': 'boolean',
        'options?': 'string[]',
        'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'provider?': 'string',
        'sku?': 'string',
        'type?': 'string',
      }),
    ).array(),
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
  .input(type({ orderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductUpdateActionOrderId = os
  .route({
    method: 'POST',
    path: '/api/v1/product/update/{action}/{orderId}',
    tags: ['v1-product'],
    summary: 'Updates metadata of an order',
    description: 'Update an existing order identified by its order id',
  })
  .input(type({ action: type('string'), orderId: type('string') }))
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
  .input(type({ orderId: type('string') }))
  .output(
    type(
      type({
        'childOrders?': 'string[]',
        'data?': 'string',
        mimeType: 'string',
        productOrderId: 'string',
        uri: 'string',
      }),
    ).or(type({ data: type({}), mimeType: 'string', productOrderId: 'string', uri: 'string' })),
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
  .output(type(type({ 'country_code?': 'string', 'country_name?': 'string' })).array())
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
  .output(type(type({ 'name?': 'string', 'status?': 'string' })).array())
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
    type(
      type({
        'cost_per_unit?': 'string',
        'max?': 'string',
        'metric_id?': 'string',
        'min?': 'string',
        'sku?': 'string',
      }),
    ).array(),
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
  .input(type({ tin: type('string'), name: type('string') }))
  .output(
    type({
      matchStatus: 'string',
      name: 'string',
      possibleMatch: 'string',
      tin: 'string',
      validationStatus: 'string',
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
    type({
      tin: type('string'),
      name: type('string'),
      'threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      einResult: 'string',
      matchedCompanies:
        Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
      tinResult: 'string',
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
  .input(type({ tin: type('string') }))
  .output(type({ matchStatus: 'string', possibleMatch: 'string', tin: 'string' }))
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
  .input(type({ country: type('string') }))
  .output(
    type({
      'candidate?': type(
        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
      ).array(),
      'company?':
        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
      confidenceScore: 'number',
      validationStatus: 'boolean',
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
  .input(type({ country: type('string') }))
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
  .input(type({ country: type('string') }))
  .output(
    type({
      'address?': 'string',
      'confirmation?': 'string',
      level: 'string',
      'name?': 'string',
      validationStatus: 'boolean',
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
  .input(type({ country: type('string') }))
  .output(
    type({
      'matches?': type(
        type({
          'company?':
            Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
          'vat?': 'string',
        }),
      ).array(),
      'searchterm_address?': 'string',
      'searchterm_country?': 'string',
      'searchterm_name?': 'string',
      'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      validationStatus: 'unknown',
      level: 'unknown',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
