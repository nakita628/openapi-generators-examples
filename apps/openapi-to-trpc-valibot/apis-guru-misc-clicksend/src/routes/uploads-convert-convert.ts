import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uploadsConvertConvertRouter = t.router({
  postUploadsConvertConvert: t.procedure
    .input(
      v.union([
        v.pipe(
          v.object({
            content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
            convert: v.pipe(
              v.string(),
              v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
            ),
          }),
          v.metadata({
            examples: [
              {
                content:
                  'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
              },
            ],
          }),
        ),
        v.object({
          convert: v.pipe(
            v.string(),
            v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
          ),
          file: v.pipe(v.string(), v.description('Your file.')),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
