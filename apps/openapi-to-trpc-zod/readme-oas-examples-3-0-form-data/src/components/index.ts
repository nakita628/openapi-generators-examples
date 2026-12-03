import * as z from 'zod'

export const TokenSchema = z.object({
  access_token: z.int32(),
  token_type: z.string(),
  expires_in: z.int32(),
})

export type TokenSchema = z.infer<typeof TokenSchema>
