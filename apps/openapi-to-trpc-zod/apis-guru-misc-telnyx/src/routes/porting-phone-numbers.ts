import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivationStatusSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PortabilityStatusSchema,
} from '../components'

const t = initTRPC.create()

export const portingPhoneNumbersRouter = t.router({
  getPortingPhoneNumbers: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[porting_order_id]': z.uuid().exactOptional(),
        'filter[phone_number]': z.string().exactOptional(),
        'filter[activation_status]': ActivationStatusSchema.exactOptional(),
        'filter[portability_status]': PortabilityStatusSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
