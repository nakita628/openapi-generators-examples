import * as z from 'zod'

export const OrderSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  petId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quantity: z.int32().exactOptional(),
  shipDate: z.iso.datetime({ offset: true }).exactOptional(),
  status: z
    .enum(['placed', 'approved', 'delivered'])
    .meta({ description: 'Order Status' })
    .exactOptional(),
  complete: z.boolean().default(false).exactOptional(),
})

export type OrderSchema = z.infer<typeof OrderSchema>

export const CategorySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type CategorySchema = z.infer<typeof CategorySchema>

export const UserSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  username: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  email: z.string().exactOptional(),
  password: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  userStatus: z.int32().meta({ description: 'User Status' }).exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>

export const TagSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type TagSchema = z.infer<typeof TagSchema>

export const PetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(40n)
    .meta({ examples: [25], readOnly: true })
    .exactOptional(),
  category: CategorySchema.exactOptional(),
  name: z.string().meta({ examples: ['doggie'] }),
  photoUrls: z.array(z.string().meta({ examples: ['https://example.com/photo.png'] })),
  tags: z.array(TagSchema).exactOptional(),
  status: z
    .enum(['available', 'pending', 'sold'])
    .meta({ description: 'pet status in the store' })
    .exactOptional(),
})

export type PetSchema = z.infer<typeof PetSchema>

export const ApiResponseSchema = z.object({
  code: z.int32().exactOptional(),
  type: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type ApiResponseSchema = z.infer<typeof ApiResponseSchema>
