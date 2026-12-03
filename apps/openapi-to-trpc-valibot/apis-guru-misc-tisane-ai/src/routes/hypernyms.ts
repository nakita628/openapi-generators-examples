import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hypernymsRouter = t.router({
  getHypernyms: t.procedure
    .input(
      v.partial(
        v.object({
          family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
          maxLevel: v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.pipe(v.number(), v.metadata({ examples: [68126] })),
                  v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['the principal bad character in a film or work of fiction'],
                    }),
                  ),
                ]),
                v.metadata({ examples: [68126] }),
              ),
            ),
            v.metadata({
              examples: [[68126, 1, 'the principal bad character in a film or work of fiction']],
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              [68126, 1, 'the principal bad character in a film or work of fiction'],
              [155184, 1, 'a member of the Jedi order in the Star Wars franchise'],
              [
                61305,
                2,
                'an imaginary person represented in a work of fiction (play or film or story).   \r\n E.g. "she is the main character in the novel"',
              ],
              [62644, 2, 'a person who does harm to others'],
              [10275, 3, 'a human being.   \r\n E.g. "there was too much for one person to do"'],
              [
                60709,
                3,
                'a creature of the imagination; a person that exists only in legends or myths or fiction',
              ],
              [61497, 3, 'a person who for some reason is not wanted or welcome'],
              [
                10268,
                4,
                'a living thing that has (or can develop) the ability to act or function independently',
              ],
              [10267, 5, 'a living (or once living) entity'],
              [10278, 6, 'an object occurring naturally; not made by man'],
              [
                10265,
                7,
                'a thing; a tangible and visible entity; an entity that can cast a shadow.   \r\n E.g. "it was full of rackets, balls and other objects"',
              ],
              [10258, 8, 'an entity that has physical existence'],
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
