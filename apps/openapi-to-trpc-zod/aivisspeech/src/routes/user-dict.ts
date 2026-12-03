import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const userDictRouter = t.router({
  getUserDict: t.procedure
    .input(
      z.object({
        enable_compound_accent: z
          .boolean()
          .default(false)
          .meta({
            description:
              '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
          })
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.union([UserDictWordSchema, UserDictWordForCompatSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
