import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CompanyAnnouncementId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyDeepsearchIsin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchLeiNumber: t.procedure
    .input(
      v.object({
        number: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
          last_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNameCountryName: t.procedure
    .input(v.object({ country: v.string(), name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNumberCountryNumber: t.procedure
    .input(v.object({ country: v.string(), number: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyMonitoringChangeTypes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringListId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CompanyMonitoringRegisterId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyMonitoringUnregisterId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyNotificationList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyNotificationListId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationRegisterId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ monitorStatus: v.string(), notificationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationUnregisterId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNameCountryName: t.procedure
    .input(
      v.object({
        country: v.string(),
        name: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNumberCountryNumber: t.procedure
    .input(
      v.object({
        country: v.string(),
        number: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanySearchCountry: t.procedure
    .input(v.object({ country: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdAnnouncements: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        data: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdSuperCountry: t.procedure
    .input(
      v.object({
        id: v.string(),
        country: v.string(),
        lang: v.optional(v.picklist(['', 'OG', 'EN'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdDataset: t.procedure
    .input(
      v.object({
        id: v.string(),
        check_stock_listing: v.optional(v.boolean()),
        dataset: v.picklist(['', 'mini', 'master', 'full', 'refresh']),
        lang: v.optional(v.picklist(['', 'EN', 'ES', 'FR'])),
      }),
    )
    .output(
      v.lazy(
        () =>
          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationBasicCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationComprehensiveCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationLookup: t.procedure
    .input(
      v.object({
        name: v.string(),
        state: v.optional(v.string()),
        zip: v.optional(v.string()),
        tight: v.optional(v.boolean()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationCheckIban: t.procedure
    .output(v.object({ valid: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationComprehensiveCheckIban: t.procedure
    .output(Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationBasicCheckCountry: t.procedure
    .input(v.object({ country: v.string() }))
    .output(
      v.object({
        companyName: v.optional(v.string()),
        confidenceScore: v.number(),
        nifNumber: v.number(),
        validationStatus: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationComprehensiveCheckCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionMonitorList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUnregisterId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUpdateId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionOrderTypeSearch: t.procedure
    .input(v.object({ type: v.picklist(['', 'B', 'P']), search: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionRetrieveId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductAvailabilitySkuSubjectId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductCatalogCountry: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductNotifierNotifierId: t.procedure
    .input(v.object({ notifierId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductNotifierOrderIdTypeUri: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductOrderConcierge: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductOrderUbo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductOrderSkuOptionSubjectId: t.procedure
    .input(v.object({ sku: v.string(), option: v.string(), subjectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductOrderSkuSubjectId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductSearchSubjectId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductStatusOrderId: t.procedure.input(v.object({ orderId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductUpdateActionOrderId: t.procedure
    .input(v.object({ action: v.string(), orderId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductOrderId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemCountries: t.procedure
    .output(v.array(v.partial(v.object({ country_code: v.string(), country_name: v.string() }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemHealth: t.procedure
    .output(v.array(v.partial(v.object({ name: v.string(), status: v.string() }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemPricelist: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationBasicCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationComprehensiveCheck: t.procedure
    .input(
      v.object({
        tin: v.string(),
        name: v.string(),
        threshold: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationNameLookup: t.procedure
    .input(v.object({ tin: v.string() }))
    .output(v.object({ matchStatus: v.string(), possibleMatch: v.string(), tin: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationBasicCheckCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationComprehensiveCheckCountry: t.procedure
    .input(v.object({ country: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLeveltwoCheckCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLookupCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
