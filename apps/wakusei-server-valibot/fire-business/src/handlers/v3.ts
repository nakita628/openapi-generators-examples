import { os } from '@orpc/server'
import * as v from 'valibot'
import { TransactionSchema } from '../components'

export const getV3AccountsIcanTransactions = os
  .route({
    method: 'GET',
    path: '/v3/accounts/{ican}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions for an account',
    description:
      'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
    successDescription: 'An array of transaction objects for the account with a count (`total`).',
  })
  .input(
    v.object({
      ican: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The ican of the account to retrieve',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ican of the account to retrieve'),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The number of records to return. Defaults to 10 - max is 200.'),
        ),
      ),
      dateRangeFrom: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range start date.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A millisecond epoch time specifying the date range start date.'),
        ),
      ),
      dateRangeTo: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range end date.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A millisecond epoch time specifying the date range end date.'),
        ),
      ),
      startAfter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        links: v.array(
          v.partial(
            v.object({
              rel: v.pipe(
                v.string(),
                v.description(
                  'The relationship of this link to the current object - self, next, prev page.',
                ),
                v.metadata({ examples: ['self'] }),
              ),
              href: v.pipe(
                v.string(),
                v.description('The URL of the linked page'),
                v.metadata({
                  examples: [
                    'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                  ],
                }),
              ),
            }),
          ),
        ),
        content: v.array(TransactionSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
