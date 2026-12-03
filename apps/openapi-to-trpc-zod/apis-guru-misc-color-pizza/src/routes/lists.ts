import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDescriptionSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .output(
      z.object({
        listDescriptions: z
          .object({
            basic: ListDescriptionSchema.exactOptional(),
            bestOf: ListDescriptionSchema.exactOptional(),
            chineseTraditional: ListDescriptionSchema.exactOptional(),
            default: ListDescriptionSchema.exactOptional(),
            french: ListDescriptionSchema.exactOptional(),
            html: ListDescriptionSchema.exactOptional(),
            japaneseTraditional: ListDescriptionSchema.exactOptional(),
            leCorbusier: ListDescriptionSchema.exactOptional(),
            nbsIscc: ListDescriptionSchema.exactOptional(),
            ntc: ListDescriptionSchema.exactOptional(),
            osxcrayons: ListDescriptionSchema.exactOptional(),
            ral: ListDescriptionSchema.exactOptional(),
            ridgway: ListDescriptionSchema.exactOptional(),
            risograph: ListDescriptionSchema.exactOptional(),
            sanzoWadaI: ListDescriptionSchema.exactOptional(),
            thesaurus: ListDescriptionSchema.exactOptional(),
            werner: ListDescriptionSchema.exactOptional(),
            wikipedia: ListDescriptionSchema.exactOptional(),
            windows: ListDescriptionSchema.exactOptional(),
            x11: ListDescriptionSchema.exactOptional(),
            xkcd: ListDescriptionSchema.exactOptional(),
          })
          .exactOptional(),
        localAvailableColorNameLists: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
