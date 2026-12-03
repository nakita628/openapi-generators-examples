import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CompanyAnnouncementId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyDeepsearchIsin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchLeiNumber: t.procedure
    .input(z.object({ number: z.string(), page: z.int32().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNameCountryName: t.procedure
    .input(z.object({ country: z.string(), name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNumberCountryNumber: t.procedure
    .input(z.object({ country: z.string(), number: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyMonitoringChangeTypes: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringListId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CompanyMonitoringRegisterId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyMonitoringUnregisterId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyNotificationList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyNotificationListId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationRegisterId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ monitorStatus: z.string(), notificationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationUnregisterId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNameCountryName: t.procedure
    .input(
      z.object({
        country: z.string(),
        name: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNumberCountryNumber: t.procedure
    .input(
      z.object({
        country: z.string(),
        number: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanySearchCountry: t.procedure
    .input(z.object({ country: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdAnnouncements: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        data: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdSuperCountry: t.procedure
    .input(
      z.object({
        id: z.string(),
        country: z.string(),
        lang: z.enum(['', 'OG', 'EN']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdDataset: t.procedure
    .input(
      z.object({
        id: z.string(),
        check_stock_listing: z.boolean().exactOptional(),
        dataset: z.enum(['', 'mini', 'master', 'full', 'refresh']),
        lang: z.enum(['', 'EN', 'ES', 'FR']).exactOptional(),
      }),
    )
    .output(
      z.lazy(
        () =>
          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationBasicCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationComprehensiveCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationLookup: t.procedure
    .input(
      z.object({
        name: z.string(),
        state: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        tight: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationCheckIban: t.procedure
    .output(z.object({ valid: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationComprehensiveCheckIban: t.procedure
    .output(Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationBasicCheckCountry: t.procedure
    .input(z.object({ country: z.string() }))
    .output(
      z.object({
        companyName: z.string().exactOptional(),
        confidenceScore: z.number(),
        nifNumber: z.number(),
        validationStatus: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationComprehensiveCheckCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionMonitorList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUnregisterId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUpdateId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionOrderTypeSearch: t.procedure
    .input(z.object({ type: z.enum(['', 'B', 'P']), search: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionRetrieveId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductAvailabilitySkuSubjectId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductCatalogCountry: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductNotifierNotifierId: t.procedure
    .input(z.object({ notifierId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductNotifierOrderIdTypeUri: t.procedure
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
    .input(z.object({ sku: z.string(), option: z.string(), subjectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductOrderSkuSubjectId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductSearchSubjectId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductStatusOrderId: t.procedure.input(z.object({ orderId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductUpdateActionOrderId: t.procedure
    .input(z.object({ action: z.string(), orderId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductOrderId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemCountries: t.procedure
    .output(
      z.array(
        z.object({
          country_code: z.string().exactOptional(),
          country_name: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemHealth: t.procedure
    .output(
      z.array(z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemPricelist: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationBasicCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationComprehensiveCheck: t.procedure
    .input(
      z.object({
        tin: z.string(),
        name: z.string(),
        threshold: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationNameLookup: t.procedure
    .input(z.object({ tin: z.string() }))
    .output(z.object({ matchStatus: z.string(), possibleMatch: z.string(), tin: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationBasicCheckCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationComprehensiveCheckCountry: t.procedure
    .input(z.object({ country: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLeveltwoCheckCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLookupCountry: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
