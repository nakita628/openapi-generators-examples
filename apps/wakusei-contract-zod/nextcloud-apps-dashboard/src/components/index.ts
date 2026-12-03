import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const WidgetSchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  icon_class: z.string(),
  icon_url: z.string(),
  widget_url: z.string().nullable(),
  item_icons_round: z.boolean(),
  item_api_versions: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  reload_interval: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  buttons: z
    .array(z.object({ type: z.string(), text: z.string(), link: z.string() }))
    .exactOptional(),
})

export type WidgetSchema = z.infer<typeof WidgetSchema>

export const WidgetItemSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  link: z.string(),
  iconUrl: z.string(),
  overlayIconUrl: z.string(),
  sinceId: z.string(),
})

export type WidgetItemSchema = z.infer<typeof WidgetItemSchema>

export const WidgetItemsSchema = z.object({
  items: z.array(WidgetItemSchema),
  emptyContentMessage: z.string(),
  halfEmptyContentMessage: z.string(),
})

export type WidgetItemsSchema = z.infer<typeof WidgetItemsSchema>
