import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaginationMetaSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  PhoneNumberBlocksJobSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberBlocksRouter = t.router({
  getPhoneNumberBlocksJobs: t.procedure
    .input(
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.literal('delete_phone_number_block'),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['delete_phone_number_block'] }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['pending', 'in_progress', 'completed', 'failed']),
            v.description('Identifies the status of the background job.'),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(PhoneNumberBlocksJobSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberBlocksJobsDeletePhoneNumberBlock: t.procedure
    .input(PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema)
    .output(v.partial(v.object({ data: PhoneNumberBlocksJobSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberBlocksJobsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: PhoneNumberBlocksJobSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
