import * as v from 'valibot'

export const StringEnumSchema = v.picklist(['available', 'pending', 'sold'])

export type StringEnumSchema = v.InferOutput<typeof StringEnumSchema>

type CircularType = { string?: string | undefined; children?: CircularType[] | undefined }

export const CircularSchema: v.GenericSchema<CircularType> = v.partial(
  v.object({ string: v.string(), children: v.array(v.lazy(() => CircularSchema)) }),
)

export type CircularSchema = v.InferOutput<typeof CircularSchema>
