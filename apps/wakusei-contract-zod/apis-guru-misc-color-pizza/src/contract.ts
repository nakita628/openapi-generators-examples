import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ColorSchema, ListDescriptionSchema, PossibleListsSchema } from './components'

export const contract = {
  get: oc
    .route({ method: 'GET', path: '/', summary: 'Get all colors of the default color name list' })
    .input(
      z.object({
        list: PossibleListsSchema.exactOptional(),
        values: z.string().exactOptional(),
        noduplicates: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        colors: z.array(ColorSchema).exactOptional(),
        paletteTitle: z.string().exactOptional(),
      }),
    ),
  getLists: oc
    .route({
      method: 'GET',
      path: '/lists/',
      summary: 'Get all colors of the default color name list',
    })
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
    ),
  getNames: oc
    .route({
      method: 'GET',
      path: '/names/',
      summary: 'Get all colors of the default color name list',
    })
    .input(z.object({ name: z.string(), list: PossibleListsSchema.exactOptional() }))
    .output(
      z.object({
        colors: z.array(ColorSchema).exactOptional(),
        paletteTitle: z.string().exactOptional(),
      }),
    ),
  getSwatch: oc
    .route({ method: 'GET', path: '/swatch/', summary: 'Generate a color swatch for any color' })
    .input(z.object({ color: z.string(), name: z.string().exactOptional() })),
}
