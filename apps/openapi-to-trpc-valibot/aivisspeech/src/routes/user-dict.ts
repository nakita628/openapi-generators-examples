import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const userDictRouter = t.router({
  getUserDict: t.procedure
    .input(
      v.object({
        enable_compound_accent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
          ),
        ),
      }),
    )
    .output(v.record(v.string(), v.union([UserDictWordSchema, UserDictWordForCompatSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
