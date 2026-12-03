import * as z from 'zod'

export const MetadataServerResponseSchema = z
  .object({ name: z.string(), version: z.string(), extensions: z.array(z.string()) })
  .meta({ description: '' })

export type MetadataServerResponseSchema = z.infer<typeof MetadataServerResponseSchema>

export const MetadataServerErrorResponseSchema = z.object({ error: z.string() })

export type MetadataServerErrorResponseSchema = z.infer<typeof MetadataServerErrorResponseSchema>

export const MetadataTensorSchema = z.object({
  name: z.string(),
  datatype: z.string(),
  shape: z.array(z.int()),
})

export type MetadataTensorSchema = z.infer<typeof MetadataTensorSchema>

export const MetadataModelResponseSchema = z.object({
  name: z.string(),
  versions: z.array(z.string()).exactOptional(),
  platform: z.string(),
  inputs: z.array(MetadataTensorSchema).exactOptional(),
  outputs: z.array(MetadataTensorSchema).exactOptional(),
  properties: z.record(z.string(), z.string()).exactOptional(),
})

export type MetadataModelResponseSchema = z.infer<typeof MetadataModelResponseSchema>

export const MetadataModelErrorResponseSchema = z.object({ error: z.string() })

export type MetadataModelErrorResponseSchema = z.infer<typeof MetadataModelErrorResponseSchema>

export const ParametersSchema = z.object({})

export type ParametersSchema = z.infer<typeof ParametersSchema>

type TensorDataType = (TensorDataType | number | string | boolean)[]

export const TensorDataSchema: z.ZodType<TensorDataType> = z.array(
  z.union([z.lazy(() => TensorDataSchema), z.number(), z.string(), z.boolean()]),
)

export type TensorDataSchema = z.infer<typeof TensorDataSchema>

export const RequestInputSchema = z.object({
  name: z.string(),
  shape: z.array(z.int()),
  datatype: z.string(),
  parameters: ParametersSchema.exactOptional(),
  data: TensorDataSchema,
})

export type RequestInputSchema = z.infer<typeof RequestInputSchema>

export const RequestOutputSchema = z.object({
  name: z.string(),
  parameters: ParametersSchema.exactOptional(),
})

export type RequestOutputSchema = z.infer<typeof RequestOutputSchema>

export const InferenceRequestSchema = z.object({
  id: z.string().exactOptional(),
  parameters: ParametersSchema.exactOptional(),
  inputs: z.array(RequestInputSchema),
  outputs: z.array(RequestOutputSchema).exactOptional(),
})

export type InferenceRequestSchema = z.infer<typeof InferenceRequestSchema>

export const ResponseOutputSchema = z.object({
  name: z.string(),
  shape: z.array(z.int()),
  datatype: z.string(),
  parameters: ParametersSchema.exactOptional(),
  data: TensorDataSchema,
})

export type ResponseOutputSchema = z.infer<typeof ResponseOutputSchema>

export const InferenceResponseSchema = z.object({
  model_name: z.string(),
  model_version: z.string().exactOptional(),
  id: z.string().exactOptional(),
  parameters: ParametersSchema.exactOptional(),
  outputs: z.array(ResponseOutputSchema),
})

export type InferenceResponseSchema = z.infer<typeof InferenceResponseSchema>

export const InferenceErrorResponseSchema = z.object({ error: z.string().exactOptional() })

export type InferenceErrorResponseSchema = z.infer<typeof InferenceErrorResponseSchema>
