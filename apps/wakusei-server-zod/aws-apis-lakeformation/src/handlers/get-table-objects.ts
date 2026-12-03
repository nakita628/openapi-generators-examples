import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTableObjectsResponseSchema } from '../components'

export const postGetTableObjects = os
  .route({
    method: 'POST',
    path: '/GetTableObjects',
    description:
      'Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The catalog containing the governed table. Defaults to the caller’s account.',
        })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The database containing the governed table.' }),
      TableName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The governed table for which to retrieve objects.' }),
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({
          description:
            'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        })
        .exactOptional(),
      QueryAsOfTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
        })
        .exactOptional(),
      PartitionPredicate: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(GetTableObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
