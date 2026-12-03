import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getConvertcurrency: oc
    .route({
      method: 'GET',
      path: '/convertcurrency',
      tags: ['Live Currency Rate Conversion'],
      summary: 'Converts amount in one currency to that of another',
      description:
        'Provide an amount in one currency (EUR, GBP, CNY, JPY, AUD, etc.), and also a second currency to convert it to. The API will return the result using current foreign exchange rates. See the API home page for a list of all supported currencies.',
      successDescription: 'Currency rate data to one US DOllar',
    })
    .input(
      type({
        license: type('string'),
        from: type('string'),
        to: type('string'),
        amount: type('string'),
      }),
    )
    .output(
      type({
        'Code?': 'string',
        'Converted?': 'string',
        'Credits?': 'string',
        'Currency?': 'string',
      }),
    ),
}
