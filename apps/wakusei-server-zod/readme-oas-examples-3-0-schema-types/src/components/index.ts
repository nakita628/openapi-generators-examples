import * as z from 'zod'

export const StringEnumSchema = z.enum(['available', 'pending', 'sold'])

export type StringEnumSchema = z.infer<typeof StringEnumSchema>

type CircularType = { string?: string; children?: CircularType[] }

export const CircularSchema: z.ZodType<CircularType> = z.object({
  string: z.string().exactOptional(),
  children: z.array(z.lazy(() => CircularSchema)).exactOptional(),
})

export type CircularSchema = z.infer<typeof CircularSchema>
