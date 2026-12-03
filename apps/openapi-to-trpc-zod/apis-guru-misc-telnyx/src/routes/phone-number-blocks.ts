import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  PhoneNumberBlocksJobSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberBlocksRouter = t.router({
  getPhoneNumberBlocksJobs: t.procedure
    .input(
      z.object({
        'filter[type]': z
          .literal('delete_phone_number_block')
          .meta({
            description: 'Identifies the type of the background job.',
            examples: ['delete_phone_number_block'],
          })
          .exactOptional(),
        'filter[status]': z
          .enum(['pending', 'in_progress', 'completed', 'failed'])
          .meta({
            description: 'Identifies the status of the background job.',
            examples: ['in_progress'],
          })
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        sort: z
          .literal('created_at')
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberBlocksJobSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberBlocksJobsDeletePhoneNumberBlock: t.procedure
    .input(PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema)
    .output(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberBlocksJobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
