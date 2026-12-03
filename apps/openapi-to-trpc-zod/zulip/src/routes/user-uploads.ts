import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const userUploadsRouter = t.router({
  postUserUploads: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            uri: z
              .string()
              .meta({
                description:
                  'The URL of the uploaded file. Alias of `url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 272). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                deprecated: true,
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The URL of the uploaded file.\n\n**Changes**: New in Zulip 9.0 (feature level 272). Previously,\nthis property was only available under the legacy `uri` name.\n',
              })
              .exactOptional(),
            filename: z
              .string()
              .meta({
                description:
                  'The filename that Zulip stored the upload as. This usually\ndiffers from the basename of the URL when HTML escaping is\nrequired to generate a valid URL.\n\nClients generating a Markdown link to a newly uploaded file\nshould do so by combining the `url` and `filename` fields in the\nresponse as follows: `[{filename}]({url})`, with care taken to\nclean `filename` of `[` and `]` characters that might break\nMarkdown rendering.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                uri: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                url: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                filename: 'zulip.txt',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUploadsRealmIdStrFilename: t.procedure
    .input(z.object({ realm_id_str: z.int(), filename: z.string() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  "A temporary URL that can be used to access the uploaded file\nwithout Zulip's normal API authentication.\n",
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                url: '/user_uploads/temporary/322F32632F39765378464E4C63306D3961396F4970705A4D74424565432F7A756C69702E7478743A316A5053616A3A3938625F44393446466D37357254315F4F414C425A4553464F6A55',
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
