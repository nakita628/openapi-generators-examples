import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AmendmentTypeSchema,
  CategoryCdSchema,
  CurrentRevisionStatusSchema,
  LawRevisionsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

export const getLawRevisionsLawIdOrNum = os
  .route({
    method: 'GET',
    path: '/law_revisions/{law_id_or_num}',
    tags: ['laws-api'],
    summary: '法令履歴一覧取得API',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）又は法令番号（`law_num`）を指定必須として、指定した法令の改正履歴が返却されます。<br>\n> &nbsp;&nbsp;改正履歴は`revisions`配下に格納されており、上から法令履歴ID（`law_revision_id`）が新しい順で改正履歴が返却されます。<br>\n> &nbsp;&nbsp;指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。<br>\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しない法令データが格納されます。\n\n> * `revisions`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存する法令データが格納されます。<br>\n',
    successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
  })
  .input(
    z.object({
      law_id_or_num: z.string(),
      law_title: z.string().exactOptional(),
      law_title_kana: z.string().exactOptional(),
      amendment_date_from: z.iso.date().exactOptional(),
      amendment_date_to: z.iso.date().exactOptional(),
      amendment_law_id: z.string().exactOptional(),
      amendment_law_num: z.string().exactOptional(),
      amendment_law_title: z.string().exactOptional(),
      amendment_law_title_kana: z.string().exactOptional(),
      amendment_promulgate_date_from: z.iso.date().exactOptional(),
      amendment_promulgate_date_to: z.iso.date().exactOptional(),
      amendment_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AmendmentTypeSchema),
          ),
        )
        .exactOptional(),
      category_cd: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CategoryCdSchema),
          ),
        )
        .exactOptional(),
      current_revision_status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CurrentRevisionStatusSchema),
          ),
        )
        .exactOptional(),
      mission: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MissionSchema),
          ),
        )
        .exactOptional(),
      remain_in_force: z.stringbool().exactOptional(),
      repeal_date_from: z.iso.date().exactOptional(),
      repeal_date_to: z.iso.date().exactOptional(),
      repeal_status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RepealStatusSchema),
          ),
        )
        .exactOptional(),
      updated_from: z.iso.date().exactOptional(),
      updated_to: z.iso.date().exactOptional(),
      response_format: z
        .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
        .exactOptional(),
    }),
  )
  .output(LawRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
