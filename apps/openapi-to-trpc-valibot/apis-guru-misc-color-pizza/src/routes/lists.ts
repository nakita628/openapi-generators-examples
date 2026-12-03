import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDescriptionSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .output(
      v.partial(
        v.object({
          listDescriptions: v.partial(
            v.object({
              basic: ListDescriptionSchema,
              bestOf: ListDescriptionSchema,
              chineseTraditional: ListDescriptionSchema,
              default: ListDescriptionSchema,
              french: ListDescriptionSchema,
              html: ListDescriptionSchema,
              japaneseTraditional: ListDescriptionSchema,
              leCorbusier: ListDescriptionSchema,
              nbsIscc: ListDescriptionSchema,
              ntc: ListDescriptionSchema,
              osxcrayons: ListDescriptionSchema,
              ral: ListDescriptionSchema,
              ridgway: ListDescriptionSchema,
              risograph: ListDescriptionSchema,
              sanzoWadaI: ListDescriptionSchema,
              thesaurus: ListDescriptionSchema,
              werner: ListDescriptionSchema,
              wikipedia: ListDescriptionSchema,
              windows: ListDescriptionSchema,
              x11: ListDescriptionSchema,
              xkcd: ListDescriptionSchema,
            }),
          ),
          localAvailableColorNameLists: v.array(v.string()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
