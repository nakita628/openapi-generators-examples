import * as v from 'valibot'

export const _400Schema = v.partial(
  v.object({
    data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Your balance is exhausted'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['400'] })),
  }),
)

export type _400Schema = v.InferOutput<typeof _400Schema>

export const _401Schema = v.partial(
  v.object({
    data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Your package has expired'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['401'] })),
  }),
)

export type _401Schema = v.InferOutput<typeof _401Schema>

export const _403Schema = v.partial(
  v.object({
    data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Invalid API Key'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['403'] })),
  }),
)

export type _403Schema = v.InferOutput<typeof _403Schema>

export const _422Schema = v.partial(
  v.object({
    data: v.pipe(v.object({}), v.metadata({ examples: ['{}'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['API key is missing'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['422'] })),
  }),
)

export type _422Schema = v.InferOutput<typeof _422Schema>

export const BalanceResponseSchema = v.partial(
  v.object({
    data: v.pipe(
      v.object({}),
      v.metadata({
        examples: [{ bank_balance: 100, basic_balance: 2000, expiry_date: '2021-05-16' }],
      }),
    ),
    message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['200'] })),
  }),
)

export type BalanceResponseSchema = v.InferOutput<typeof BalanceResponseSchema>

export const IBANResultSchema = v.partial(
  v.object({
    data: v.pipe(
      v.object({}),
      v.metadata({
        examples: [
          {
            bank: {
              address: 'TORNIMAE 2 FLOOR 10',
              bank_name: 'AS SEB PANK',
              bic: 'EEUHEE2X',
              city: 'TALLINN',
              phone: '',
              state: '',
              zip: '15010',
            },
            bank_account: '00102014568',
            bban: '1000001020145685',
            country_code: 'EE',
            country_name: 'Estonia',
            currency_code: 'EUR',
            iso_alpha3: 'EST',
            sepa: {
              sepa_b2b: 'No',
              sepa_card_clearing: 'No',
              sepa_credit_transfer: 'Yes',
              sepa_direct_debit: 'No',
              sepa_sdd_core: 'No',
            },
            sepa_member: 'Yes',
          },
        ],
      }),
    ),
    expremental: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Valid IBAN Number'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['200'] })),
    validations: v.pipe(
      v.array(v.any()),
      v.metadata({
        examples: [
          [
            { message: 'Valid IBAN length', result: 200 },
            { message: 'Valid IBAN Checksum', result: 200 },
          ],
        ],
      }),
    ),
  }),
)

export type IBANResultSchema = v.InferOutput<typeof IBANResultSchema>

export const IBANResultBasicSchema = v.partial(
  v.object({
    data: v.pipe(
      v.object({}),
      v.metadata({
        examples: [
          {
            bban: '1000001020145685',
            country_code: 'EE',
            country_name: 'Estonia',
            currency_code: 'EUR',
            iso_alpha3: 'EST',
            sepa: [],
            sepa_member: 'Yes',
          },
        ],
      }),
    ),
    expremental: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['0'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['Valid IBAN Number'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['200'] })),
    validations: v.pipe(
      v.array(v.any()),
      v.metadata({
        examples: [
          [
            { message: 'Valid IBAN length', result: 200 },
            { message: 'Valid IBAN Checksum', result: 200 },
          ],
        ],
      }),
    ),
  }),
)

export type IBANResultBasicSchema = v.InferOutput<typeof IBANResultBasicSchema>
