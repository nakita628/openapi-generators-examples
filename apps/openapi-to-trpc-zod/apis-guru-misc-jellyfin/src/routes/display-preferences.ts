import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisplayPreferencesDtoSchema, ScrollDirectionSchema, SortOrderSchema } from '../components'

const t = initTRPC.create()

export const DisplayPreferencesRouter = t.router({
  getDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
        userId: z.uuid().meta({ description: 'User id.' }),
        client: z.string().meta({ description: 'Client.' }),
      }),
    )
    .output(DisplayPreferencesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
        userId: z.uuid().meta({ description: 'User Id.' }),
        client: z.string().meta({ description: 'Client.' }),
        Client: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the client.' })
          .exactOptional(),
        CustomPrefs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Gets or sets the custom prefs.' })
          .exactOptional(),
        Id: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the user id.' })
          .exactOptional(),
        IndexBy: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the index by.' })
          .exactOptional(),
        PrimaryImageHeight: z
          .int32()
          .meta({ description: 'Gets or sets the height of the primary image.' })
          .exactOptional(),
        PrimaryImageWidth: z
          .int32()
          .meta({ description: 'Gets or sets the width of the primary image.' })
          .exactOptional(),
        RememberIndexing: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [remember indexing].' })
          .exactOptional(),
        RememberSorting: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [remember sorting].' })
          .exactOptional(),
        ScrollDirection: ScrollDirectionSchema.exactOptional(),
        ShowBackdrop: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether to show backdrops on this item.',
          })
          .exactOptional(),
        ShowSidebar: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [show sidebar].' })
          .exactOptional(),
        SortBy: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the sort by.' })
          .exactOptional(),
        SortOrder: SortOrderSchema.exactOptional(),
        ViewType: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the type of the view.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
