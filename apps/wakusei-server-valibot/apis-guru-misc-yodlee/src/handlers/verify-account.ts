import { os } from '@orpc/server'
import * as v from 'valibot'
import { VerifyTransactionCriteriaSchema } from '../components'

export const postVerifyAccountProviderAccountId = os
  .route({
    method: 'POST',
    path: '/verifyAccount/{providerAccountId}',
    tags: ['Verify Account'],
    summary: 'Verify Accounts Using Transactions',
    description:
      "The verify account service is used to verify the account's ownership by  matching the transaction details with the accounts aggregated for the user.<br><ul><li>If a match is identified, the service returns details of all the accounts along with the matched transaction's details.<li>If no transaction match is found, an empty response will be returned.<li>A maximum of 5 transactionCriteria can be passed in a request.<li>The baseType, date, and amount parameters should mandatorily be passed.<li>The optional dateVariance parameter cannot be more than 7 days. For example, +7, -4, or +/-2.<li>Pass the container or accountId parameters for better performance.<li>This service supports the localization feature and accepts locale as a header parameter.</li></ul>",
  })
  .input(
    v.object({
      providerAccountId: v.string(),
      accountId: v.optional(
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
      container: v.optional(
        v.picklist([
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ]),
      ),
      transactionCriteria: v.array(VerifyTransactionCriteriaSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
