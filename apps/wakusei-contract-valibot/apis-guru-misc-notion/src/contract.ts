import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1BlocksId: oc
    .route({
      method: 'GET',
      path: '/v1/blocks/{id}',
      tags: ['Blocks'],
      summary: 'Retrieve a block',
      description: 'Retrieve a block',
      successDescription: '200 Success - Retrieve a block',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })) }))
    .output(
      v.partial(
        v.object({
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-08-06T17:46:00.000Z'] })),
          has_children: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['4868767d-9029-4b9d-a41b-652ef4c9c7b9'] }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2021-08-12T00:12:00.000Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
          paragraph: v.partial(
            v.object({
              text: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      annotations: v.partial(
                        v.object({
                          bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                          italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        }),
                      ),
                      href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                      plain_text: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                      text: v.partial(
                        v.object({
                          content: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                          link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                        }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    }),
                  ),
                ),
                v.metadata({
                  examples: [
                    [
                      {
                        annotations: {
                          bold: false,
                          code: false,
                          color: 'default',
                          italic: false,
                          strikethrough: false,
                          underline: false,
                        },
                        href: null,
                        plain_text: 'hello to you',
                        text: { content: 'hello to you', link: null },
                        type: 'text',
                      },
                    ],
                  ],
                }),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['paragraph'] })),
        }),
      ),
    ),
  deleteV1BlocksId: oc
    .route({
      method: 'DELETE',
      path: '/v1/blocks/{id}',
      tags: ['Blocks'],
      summary: 'Delete a block',
      description: 'Delete a block',
      successDescription: '200 Success - Delete a block',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })) }))
    .output(
      v.partial(
        v.object({
          archived: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          created_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-08-06T17:46:00.000Z'] })),
          has_children: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['4868767d-9029-4b9d-a41b-652ef4c9c7b9'] }),
          ),
          last_edited_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['92a680bb-6970-4726-952b-4f4c03bff617'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2022-02-24T22:26:00.000Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
          paragraph: v.partial(
            v.object({
              text: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      annotations: v.partial(
                        v.object({
                          bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                          italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        }),
                      ),
                      href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                      plain_text: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                      text: v.partial(
                        v.object({
                          content: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                          link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                        }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    }),
                  ),
                ),
                v.metadata({
                  examples: [
                    [
                      {
                        annotations: {
                          bold: false,
                          code: false,
                          color: 'default',
                          italic: false,
                          strikethrough: false,
                          underline: false,
                        },
                        href: null,
                        plain_text: 'hello to you',
                        text: { content: 'hello to you', link: null },
                        type: 'text',
                      },
                    ],
                  ],
                }),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['paragraph'] })),
        }),
      ),
    ),
  patchV1BlocksId: oc
    .route({
      method: 'PATCH',
      path: '/v1/blocks/{id}',
      tags: ['Blocks'],
      summary: 'Update a block',
      description:
        'This endpoint allows you to update block content. [See Full Documentation](https://developers.notion.com/reference/update-a-block)',
      successDescription: '200 Success - Update a block',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })),
        paragraph: v.optional(
          v.partial(
            v.object({
              rich_text: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      text: v.partial(
                        v.object({
                          content: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                        }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    }),
                  ),
                ),
                v.metadata({ examples: [[{ text: { content: 'hello to you' }, type: 'text' }]] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-08-06T17:46:00.000Z'] })),
          has_children: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['4868767d-9029-4b9d-a41b-652ef4c9c7b9'] }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2021-08-12T00:12:00.000Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
          paragraph: v.partial(
            v.object({
              text: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      annotations: v.partial(
                        v.object({
                          bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                          italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        }),
                      ),
                      href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                      plain_text: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                      text: v.partial(
                        v.object({
                          content: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                          link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                        }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    }),
                  ),
                ),
                v.metadata({
                  examples: [
                    [
                      {
                        annotations: {
                          bold: false,
                          code: false,
                          color: 'default',
                          italic: false,
                          strikethrough: false,
                          underline: false,
                        },
                        href: null,
                        plain_text: 'hello to you',
                        text: { content: 'hello to you', link: null },
                        type: 'text',
                      },
                    ],
                  ],
                }),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['paragraph'] })),
        }),
      ),
    ),
  getV1BlocksIdChildren: oc
    .route({
      method: 'GET',
      path: '/v1/blocks/{id}/children',
      tags: ['Blocks'],
      summary: 'Retrieve block children',
      description: 'Retrieve block children',
      successDescription: '200 Success - Retrieve block children',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })),
        page_size: v.optional(v.pipe(v.string(), v.metadata({ examples: ['100'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          has_more: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          next_cursor: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          results: v.pipe(
            v.array(
              v.partial(
                v.object({
                  created_time: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2021-04-27T20:38:19.437Z'] }),
                  ),
                  has_children: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['48c1ffb5-2789-4025-937b-2c35eaaaab3f'] }),
                  ),
                  last_edited_time: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2021-04-27T20:38:19.437Z'] }),
                  ),
                  object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
                  paragraph: v.partial(
                    v.object({
                      text: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              annotations: v.partial(
                                v.object({
                                  bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                  code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                  color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                                  italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                  strikethrough: v.pipe(
                                    v.boolean(),
                                    v.metadata({ examples: [false] }),
                                  ),
                                  underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                }),
                              ),
                              href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                              plain_text: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: [
                                    'I think we can all agree that Silicon Valley needs more adult supervision right about now.',
                                  ],
                                }),
                              ),
                              text: v.partial(
                                v.object({
                                  content: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: [
                                        'I think we can all agree that Silicon Valley needs more adult supervision right about now.',
                                      ],
                                    }),
                                  ),
                                  link: v.pipe(
                                    v.nullable(v.any()),
                                    v.metadata({ examples: [null] }),
                                  ),
                                }),
                              ),
                              type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                annotations: {
                                  bold: false,
                                  code: false,
                                  color: 'default',
                                  italic: false,
                                  strikethrough: false,
                                  underline: false,
                                },
                                href: null,
                                plain_text:
                                  'I think we can all agree that Silicon Valley needs more adult supervision right about now.',
                                text: {
                                  content:
                                    'I think we can all agree that Silicon Valley needs more adult supervision right about now.',
                                  link: null,
                                },
                                type: 'text',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['unsupported'] })),
                  unsupported: v.partial(v.object({})),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '48c1ffb5-2789-4025-937b-2c35eaaaab3f',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    type: 'unsupported',
                    unsupported: {},
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'e381a0a3-4efb-4ba9-aa93-45b70fa9ce7f',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'I think we can all agree that Silicon Valley needs more adult supervision right about now.',
                          text: {
                            content:
                              'I think we can all agree that Silicon Valley needs more adult supervision right about now.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'ce5f79ac-8145-44ab-be3b-8ad143d6f8a7',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Is the solution for its companies to hire a chief ethics officer?',
                          text: {
                            content:
                              'Is the solution for its companies to hire a chief ethics officer?',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '0387b374-7847-4ddc-bc53-6b0813ce4ed4',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'While some tech companies like Google have top compliance officers and others turn to legal teams to police themselves, no big tech companies that I know of have yet taken this step. But a lot of them seem to be talking about it, and I’ve discussed the idea with several chief executives recently. Why? Because slowly, then all at once, it feels like too many digital leaders have lost their minds.',
                          text: {
                            content:
                              'While some tech companies like Google have top compliance officers and others turn to legal teams to police themselves, no big tech companies that I know of have yet taken this step. But a lot of them seem to be talking about it, and I’ve discussed the idea with several chief executives recently. Why? Because slowly, then all at once, it feels like too many digital leaders have lost their minds.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'da035311-5af3-48bc-8279-d28d9f4ef2e2',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'It’s probably no surprise, considering the complex problems the tech industry faces. As one ethical quandary after another has hit its profoundly ill-prepared executives, their once-pristine reputations have fallen like palm trees in a hurricane. These last two weeks alone show how tech is stumbling to react to big world issues armed with only bubble world skills:',
                          text: {
                            content:
                              'It’s probably no surprise, considering the complex problems the tech industry faces. As one ethical quandary after another has hit its profoundly ill-prepared executives, their once-pristine reputations have fallen like palm trees in a hurricane. These last two weeks alone show how tech is stumbling to react to big world issues armed with only bubble world skills:',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '63a60fca-4a11-43eb-8773-c5f0164a3117',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'As a journalist is beheaded and dismembered at the direction of Saudi Arabian leaders (allegedly, but the killers did bring a bone saw), Silicon Valley is swimming in oceans of money from the kingdom’s Public Investment Fund. Saudi funding includes hundreds of millions for Magic Leap, and huge investments in hot public companies like Tesla. Most significantly: Saudis have invested about $45 billion in SoftBank’s giant Vision Fund, which has in turn doused the tech landscape — $4.4 billion to WeWork, $250 million to Slack, and $300 million to the dog-walking app Wag. In total Uber has gotten almost $14 billion, either through direct investments from the Public Investment Fund or through the Saudis’ funding of the Vision Fund. A billion here, a billion there and it all adds up.',
                          text: {
                            content:
                              'As a journalist is beheaded and dismembered at the direction of Saudi Arabian leaders (allegedly, but the killers did bring a bone saw), Silicon Valley is swimming in oceans of money from the kingdom’s Public Investment Fund. Saudi funding includes hundreds of millions for Magic Leap, and huge investments in hot public companies like Tesla. Most significantly: Saudis have invested about $45 billion in SoftBank’s giant Vision Fund, which has in turn doused the tech landscape — $4.4 billion to WeWork, $250 million to Slack, and $300 million to the dog-walking app Wag. In total Uber has gotten almost $14 billion, either through direct investments from the Public Investment Fund or through the Saudis’ funding of the Vision Fund. A billion here, a billion there and it all adds up.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '8c58c8f1-86ae-4a14-b6b9-74f5fa579620',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: '[',
                          text: { content: '[', link: null },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: 'Kara Swisher answered your questions about her column ',
                          text: {
                            content: 'Kara Swisher answered your questions about her column ',
                            link: null,
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'https://twitter.com/karaswisher/status/1054842303922298880',
                          plain_text: 'on Twitter',
                          text: {
                            content: 'on Twitter',
                            link: {
                              url: 'https://twitter.com/karaswisher/status/1054842303922298880',
                            },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: '.',
                          text: { content: '.', link: null },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: ']',
                          text: { content: ']', link: null },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '875d3aff-086b-45da-9ed1-bc3ddb185229',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Facebook introduced a new home video device called Portal, and promised that what could be seen as a surveillance tool would not share data for the sake of ad targeting. Soon after, as ',
                          text: {
                            content:
                              'Facebook introduced a new home video device called Portal, and promised that what could be seen as a surveillance tool would not share data for the sake of ad targeting. Soon after, as ',
                            link: null,
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'https://www.recode.net/2018/10/16/17966102/facebook-portal-ad-targeting-data-collection',
                          plain_text: 'reported by Recode',
                          text: {
                            content: 'reported by Recode',
                            link: {
                              url: 'https://www.recode.net/2018/10/16/17966102/facebook-portal-ad-targeting-data-collection',
                            },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            ', Facebook admitted that “data about who you call and data about which apps you use on Portal ',
                          text: {
                            content:
                              ', Facebook admitted that “data about who you call and data about which apps you use on Portal ',
                            link: null,
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: 'can',
                          text: { content: 'can', link: null },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            ' be used to target you with ads on other Facebook-owned properties.” Oh. Um. That’s awkward.',
                          text: {
                            content:
                              ' be used to target you with ads on other Facebook-owned properties.” Oh. Um. That’s awkward.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '306ab0fb-6daa-4c5b-b1f7-f51a5f92b6ff',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'After agreeing to pay $20 million to the Securities and Exchange Commission for an ill-advised tweet about possible funding (from the Saudis, by the way), the Tesla co-founder Elon Musk proceeded to troll the regulatory agency on, you got it, Twitter. And even though the ',
                          text: {
                            content:
                              'After agreeing to pay $20 million to the Securities and Exchange Commission for an ill-advised tweet about possible funding (from the Saudis, by the way), the Tesla co-founder Elon Musk proceeded to troll the regulatory agency on, you got it, Twitter. And even though the ',
                            link: null,
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'https://www.sec.gov/news/press-release/2018-226',
                          plain_text:
                            'settlement called for some kind of control of his communications',
                          text: {
                            content:
                              'settlement called for some kind of control of his communications',
                            link: { url: 'https://www.sec.gov/news/press-release/2018-226' },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            ', it appears that Mr. Musk will continue tweeting until someone steals his phone.',
                          text: {
                            content:
                              ', it appears that Mr. Musk will continue tweeting until someone steals his phone.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '122b1457-4129-4513-abaa-7cce7d66e4a1',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Finally, Google took six months to make public that user data on its social network, Google Plus, ',
                          text: {
                            content:
                              'Finally, Google took six months to make public that user data on its social network, Google Plus, ',
                            link: null,
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'https://www.nytimes.com/2018/10/08/technology/google-plus-security-disclosure.html?module=inline',
                          plain_text: 'had been exposed',
                          text: {
                            content: 'had been exposed',
                            link: {
                              url: 'https://www.nytimes.com/2018/10/08/technology/google-plus-security-disclosure.html?module=inline',
                            },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            ' and that profiles of up to 500,000 users may have been compromised. While the service failed long ago, because it was pretty much designed by antisocial people, this lack of concern for privacy was profound.',
                          text: {
                            content:
                              ' and that profiles of up to 500,000 users may have been compromised. While the service failed long ago, because it was pretty much designed by antisocial people, this lack of concern for privacy was profound.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '4d4af599-556f-4d8b-af8e-4d01ebe2aa27',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Grappling with what to say and do about the disasters they themselves create is only the beginning. Then there are the broader issues that the denizens of Silicon Valley expect their employers to have a stance on: immigration, income inequality, artificial intelligence, automation, transgender rights, climate change, privacy, data rights and whether tech companies should be helping the government do controversial things. It’s an ethical swamp out there.',
                          text: {
                            content:
                              'Grappling with what to say and do about the disasters they themselves create is only the beginning. Then there are the broader issues that the denizens of Silicon Valley expect their employers to have a stance on: immigration, income inequality, artificial intelligence, automation, transgender rights, climate change, privacy, data rights and whether tech companies should be helping the government do controversial things. It’s an ethical swamp out there.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'f5775df5-59eb-4533-a2cb-e150412ec4f6',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'That’s why, in a recent interview, Marc Benioff, the co-chief executive and a founder of Salesforce, told me he was in the process of hiring a chief ethical officer to help anticipate and address any thorny conundrums it might encounter as a business — like the decision it had to make a few months back about whether it should stop providing recruitment software for Customs and Border Protection because of the government’s policy of separating immigrant families at the border.',
                          text: {
                            content:
                              'That’s why, in a recent interview, Marc Benioff, the co-chief executive and a founder of Salesforce, told me he was in the process of hiring a chief ethical officer to help anticipate and address any thorny conundrums it might encounter as a business — like the decision it had to make a few months back about whether it should stop providing recruitment software for Customs and Border Protection because of the government’s policy of separating immigrant families at the border.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '31405c6e-7ece-4667-8c4d-36c9d79a0bfa',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Amid much criticism, Mr. Benioff decided to keep the contract, but said he would focus more on social and political issues.',
                          text: {
                            content:
                              'Amid much criticism, Mr. Benioff decided to keep the contract, but said he would focus more on social and political issues.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'a2ab7e8a-d521-401d-89ae-9eb27efb9990',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'At a recent company event, he elaborated: “We can have a structured conversation not just with our own employees myopically, but by bringing in the key advisers, supporters and pundits and philosophers and everybody necessary to ask the question if what we are doing today is ethical and humane.”',
                          text: {
                            content:
                              'At a recent company event, he elaborated: “We can have a structured conversation not just with our own employees myopically, but by bringing in the key advisers, supporters and pundits and philosophers and everybody necessary to ask the question if what we are doing today is ethical and humane.”',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'a4498e1e-8b85-48d7-802a-db447ca7d1ac',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            '23andMe has also toyed with the idea of hiring a chief ethics officer. In an interview I did this week with its chief executive, Anne Wojcicki, she said the genetics company had even interviewed candidates, but that many of them wanted to remain in academia to be freer to ponder these issues. She acknowledged that the collection of DNA data is rife with ethical considerations, but said, “I think it has to be our management and leaders who have to add this to our skill set, rather than just hire one person to determine this.”',
                          text: {
                            content:
                              '23andMe has also toyed with the idea of hiring a chief ethics officer. In an interview I did this week with its chief executive, Anne Wojcicki, she said the genetics company had even interviewed candidates, but that many of them wanted to remain in academia to be freer to ponder these issues. She acknowledged that the collection of DNA data is rife with ethical considerations, but said, “I think it has to be our management and leaders who have to add this to our skill set, rather than just hire one person to determine this.”',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'cbf7e7e0-5552-4b3f-b09e-9dcca120931c',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'When asked about the idea of a single source of wisdom on ethics, some point out that legal or diversity/inclusion departments are designed for that purpose and that the ethics should really come from the top — the chief executive.',
                          text: {
                            content:
                              'When asked about the idea of a single source of wisdom on ethics, some point out that legal or diversity/inclusion departments are designed for that purpose and that the ethics should really come from the top — the chief executive.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: 'd24b2887-0f1f-4e91-99c1-c295bed8ad65',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Also of concern is the possibility that a single person would not get listened to or, worse, get steamrollered. And, if the person was bad at the job, of course, it could drag the whole thing down.',
                          text: {
                            content:
                              'Also of concern is the possibility that a single person would not get listened to or, worse, get steamrollered. And, if the person was bad at the job, of course, it could drag the whole thing down.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '78c55f65-c8b8-4364-a369-c40699968e90',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Others are more worried that the move would be nothing but window dressing. One consultant who focuses on ethics, but did not want to be named, told me: “We haven’t even defined ethics, so what even is ethical use, especially for Silicon Valley companies that are babies in this game?”',
                          text: {
                            content:
                              'Others are more worried that the move would be nothing but window dressing. One consultant who focuses on ethics, but did not want to be named, told me: “We haven’t even defined ethics, so what even is ethical use, especially for Silicon Valley companies that are babies in this game?”',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '0b492111-1586-4a73-8848-04f0c391aadc',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'How can an industry that, unlike other business sectors, persistently promotes itself as doing good, learn to do that in reality? Do you want to not do harm, or do you want to do good? These are two totally different things.',
                          text: {
                            content:
                              'How can an industry that, unlike other business sectors, persistently promotes itself as doing good, learn to do that in reality? Do you want to not do harm, or do you want to do good? These are two totally different things.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '302f8229-2404-460b-8c3c-e7058b4365e5',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'And how do you put an official ethical system in place without it seeming like you’re telling everyone how to behave? Who gets to decide those rules anyway, setting a moral path for the industry and — considering tech companies’ enormous power — the world.',
                          text: {
                            content:
                              'And how do you put an official ethical system in place without it seeming like you’re telling everyone how to behave? Who gets to decide those rules anyway, setting a moral path for the industry and — considering tech companies’ enormous power — the world.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '8f9bc91c-5662-4b3f-a110-809f46b79f49',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: false,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text:
                            'Like I said, adult supervision. Or maybe, better still, Silicon Valley itself has to grow up.',
                          text: {
                            content:
                              'Like I said, adult supervision. Or maybe, better still, Silicon Valley itself has to grow up.',
                            link: null,
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                  {
                    created_time: '2021-04-27T20:38:19.437Z',
                    has_children: false,
                    id: '7bea1831-a25c-4b3e-8c9b-b37de814f948',
                    last_edited_time: '2021-04-27T20:38:19.437Z',
                    object: 'block',
                    paragraph: {
                      text: [
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: 'Follow The New York Times Opinion section on ',
                          text: {
                            content: 'Follow The New York Times Opinion section on ',
                            link: null,
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'https://www.facebook.com/nytopinion',
                          plain_text: 'Facebook',
                          text: {
                            content: 'Facebook',
                            link: { url: 'https://www.facebook.com/nytopinion' },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: ', ',
                          text: { content: ', ', link: null },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'http://twitter.com/NYTOpinion',
                          plain_text: 'Twitter (@NYTopinion)',
                          text: {
                            content: 'Twitter (@NYTopinion)',
                            link: { url: 'http://twitter.com/NYTOpinion' },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: ' and ',
                          text: { content: ' and ', link: null },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'https://www.instagram.com/nytopinion/',
                          plain_text: 'Instagram',
                          text: {
                            content: 'Instagram',
                            link: { url: 'https://www.instagram.com/nytopinion/' },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: ', and sign up for the ',
                          text: { content: ', and sign up for the ', link: null },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: 'http://www.nytimes.com/newsletters/opiniontoday/',
                          plain_text: 'Opinion Today newsletter',
                          text: {
                            content: 'Opinion Today newsletter',
                            link: { url: 'http://www.nytimes.com/newsletters/opiniontoday/' },
                          },
                          type: 'text',
                        },
                        {
                          annotations: {
                            bold: false,
                            code: false,
                            color: 'default',
                            italic: true,
                            strikethrough: false,
                            underline: false,
                          },
                          href: null,
                          plain_text: '.',
                          text: { content: '.', link: null },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
  patchV1BlocksIdChildren: oc
    .route({
      method: 'PATCH',
      path: '/v1/blocks/{id}/children',
      tags: ['Blocks'],
      summary: 'Append block children',
      description: 'Append block children',
      successDescription: '200 Success - Append block children',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })),
        children: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  heading_2: v.partial(
                    v.object({
                      text: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              text: v.partial(
                                v.object({
                                  content: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Lacinato kale'] }),
                                  ),
                                }),
                              ),
                              type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [[{ text: { content: 'Lacinato kale' }, type: 'text' }]],
                        }),
                      ),
                    }),
                  ),
                  object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
                  paragraph: v.partial(
                    v.object({
                      rich_text: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              text: v.partial(
                                v.object({
                                  content: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: [
                                        'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                      ],
                                    }),
                                  ),
                                  link: v.partial(
                                    v.object({
                                      url: v.pipe(
                                        v.string(),
                                        v.metadata({
                                          examples: ['https://en.wikipedia.org/wiki/Lacinato_kale'],
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                text: {
                                  content:
                                    'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                  link: { url: 'https://en.wikipedia.org/wiki/Lacinato_kale' },
                                },
                                type: 'text',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['heading_2'] })),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    heading_2: { text: [{ text: { content: 'Lacinato kale' }, type: 'text' }] },
                    object: 'block',
                    type: 'heading_2',
                  },
                  {
                    object: 'block',
                    paragraph: {
                      rich_text: [
                        {
                          text: {
                            content:
                              'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                            link: { url: 'https://en.wikipedia.org/wiki/Lacinato_kale' },
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          child_page: v.partial(
            v.object({
              title: v.pipe(
                v.string(),
                v.metadata({ examples: ['Who Will Teach Silicon Valley to Be Ethical? '] }),
              ),
            }),
          ),
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-04-27T20:38:19.437Z'] })),
          has_children: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['a1712d54-53e4-4893-a69d-4d581cd2c845'] }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2021-05-12T06:07:37.724Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['child_page'] })),
        }),
      ),
    ),
  getV1Comments: oc
    .route({
      method: 'GET',
      path: '/v1/comments',
      tags: ['Comments'],
      summary: 'Retrieve comments',
      description: 'Retrieve a user object using the ID specified in the request path.',
      successDescription: '200 Success - Retrieve a comment',
    })
    .input(
      v.object({
        block_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] }))),
        page_size: v.optional(v.pipe(v.string(), v.metadata({ examples: ['100'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          comment: v.partial(v.object({})),
          has_more: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          next_cursor: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          results: v.pipe(
            v.array(
              v.partial(
                v.object({
                  created_by: v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['952f41bb-da96-4d36-9c2e-74924eee8ef1'] }),
                      ),
                      object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
                    }),
                  ),
                  created_time: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-07-15T21:38:00.000Z'] }),
                  ),
                  discussion_id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['ce18f8c6-ef2a-427f-b416-43531fc7c117'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['ed4c62f2-c0ad-4081-b6b8-dad025637741'] }),
                  ),
                  last_edited_time: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2022-07-15T21:38:00.000Z'] }),
                  ),
                  object: v.pipe(v.string(), v.metadata({ examples: ['comment'] })),
                  parent: v.partial(
                    v.object({
                      block_id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['5d4ca33c-d6b7-4675-93d9-84b70af45d1c'] }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['block_id'] })),
                    }),
                  ),
                  rich_text: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          annotations: v.partial(
                            v.object({
                              bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                            }),
                          ),
                          href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                          plain_text: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Please cite your source'] }),
                          ),
                          text: v.partial(
                            v.object({
                              content: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Please cite your source'] }),
                              ),
                              link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                        }),
                      ),
                    ),
                    v.metadata({
                      examples: [
                        [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text: 'Please cite your source',
                            text: { content: 'Please cite your source', link: null },
                            type: 'text',
                          },
                        ],
                      ],
                    }),
                  ),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    created_by: { id: '952f41bb-da96-4d36-9c2e-74924eee8ef1', object: 'user' },
                    created_time: '2022-07-15T21:38:00.000Z',
                    discussion_id: 'ce18f8c6-ef2a-427f-b416-43531fc7c117',
                    id: 'ed4c62f2-c0ad-4081-b6b8-dad025637741',
                    last_edited_time: '2022-07-15T21:38:00.000Z',
                    object: 'comment',
                    parent: { block_id: '5d4ca33c-d6b7-4675-93d9-84b70af45d1c', type: 'block_id' },
                    rich_text: [
                      {
                        annotations: {
                          bold: false,
                          code: false,
                          color: 'default',
                          italic: false,
                          strikethrough: false,
                          underline: false,
                        },
                        href: null,
                        plain_text: 'Please cite your source',
                        text: { content: 'Please cite your source', link: null },
                        type: 'text',
                      },
                    ],
                  },
                  {
                    created_by: { id: '952f41bb-da96-4d36-9c2e-74924eee8ef1', object: 'user' },
                    created_time: '2022-07-15T21:38:00.000Z',
                    discussion_id: 'e63f446f-a84a-4cab-8f5a-b9e7779ecb67',
                    id: '8949cb38-aee6-4c62-ba96-6ef7df9b4cf2',
                    last_edited_time: '2022-07-15T21:38:00.000Z',
                    object: 'comment',
                    parent: { block_id: '5d4ca33c-d6b7-4675-93d9-84b70af45d1c', type: 'block_id' },
                    rich_text: [
                      {
                        annotations: {
                          bold: false,
                          code: false,
                          color: 'default',
                          italic: false,
                          strikethrough: false,
                          underline: false,
                        },
                        href: null,
                        plain_text: 'What other nutrients does kale have?',
                        text: { content: 'What other nutrients does kale have?', link: null },
                        type: 'text',
                      },
                    ],
                  },
                  {
                    created_by: { id: 'e450a39e-9051-4d36-bc4e-8581611fc592', object: 'user' },
                    created_time: '2022-07-18T21:48:00.000Z',
                    discussion_id: 'ce18f8c6-ef2a-427f-b416-43531fc7c117',
                    id: '6cd52483-6d55-4f8a-a724-4adb1c17ed43',
                    last_edited_time: '2022-07-18T21:48:00.000Z',
                    object: 'comment',
                    parent: { block_id: '5d4ca33c-d6b7-4675-93d9-84b70af45d1c', type: 'block_id' },
                    rich_text: [
                      {
                        annotations: {
                          bold: false,
                          code: false,
                          color: 'default',
                          italic: false,
                          strikethrough: false,
                          underline: false,
                        },
                        href: 'https://www.healthline.com/nutrition/10-proven-benefits-of-kale',
                        plain_text:
                          'https://www.healthline.com/nutrition/10-proven-benefits-of-kale',
                        text: {
                          content:
                            'https://www.healthline.com/nutrition/10-proven-benefits-of-kale',
                          link: {
                            url: 'https://www.healthline.com/nutrition/10-proven-benefits-of-kale',
                          },
                        },
                        type: 'text',
                      },
                    ],
                  },
                ],
              ],
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['comment'] })),
        }),
      ),
    ),
  getV1DatabasesId: oc
    .route({
      method: 'GET',
      path: '/v1/databases/{id}',
      tags: ['Databases'],
      summary: 'Retrieve a database',
      description: 'Retrieves a database object using the ID specified in the request path. ',
      successDescription: '200 Success - Retrieve a Database',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          cover: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          created_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-04-27T20:38:00.000Z'] })),
          icon: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['8e2c2b76-9e1d-47d2-87b9-ed3035d607ae'] }),
          ),
          last_edited_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2022-02-24T22:14:00.000Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['database'] })),
          parent: v.partial(
            v.object({
              page_id: v.pipe(
                v.string(),
                v.metadata({ examples: ['c4d39556-6364-46a1-8a61-ebbb668f7445'] }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['page_id'] })),
            }),
          ),
          properties: v.partial(
            v.object({
              Author: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['qNw_'] })),
                  multi_select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['15592971-7b30-43d5-9406-2eb69b13fcae'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Spencer Greenberg'] }),
                              ),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: '15592971-7b30-43d5-9406-2eb69b13fcae',
                                name: 'Spencer Greenberg',
                              },
                              {
                                color: 'default',
                                id: 'b80a988e-dccf-4f74-b764-6ca0e49ed1b8',
                                name: 'Seth Stephens-Davidowitz',
                              },
                              {
                                color: 'default',
                                id: '0e71ee06-199d-46a4-834c-01084c8f76cb',
                                name: 'Andrew Russell',
                              },
                              {
                                color: 'default',
                                id: '5807ec38-4879-4455-9f30-5352e90e8b79',
                                name: 'Lee Vinsel',
                              },
                              {
                                color: 'default',
                                id: '4cf10a64-f3da-449c-8e04-ce6e338bbdbd',
                                name: 'Megan Greenwell',
                              },
                              {
                                color: 'default',
                                id: '833e2c78-35ed-4601-badc-50c323341d76',
                                name: 'Kara Swisher',
                              },
                              {
                                color: 'default',
                                id: '82e594e2-b1c5-4271-ac19-1a723a94a533',
                                name: 'Paul Romer',
                              },
                              {
                                color: 'default',
                                id: 'ae3a2cbe-1fc9-4376-be35-331628b34623',
                                name: 'Karen Swallow Prior',
                              },
                              {
                                color: 'default',
                                id: 'da068e78-dfe2-4434-9fd7-b7450b3e5830',
                                name: 'Judith Shulevitz',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Author'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['multi_select'] })),
                }),
              ),
              Link: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['VVMi'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Link'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['url'] })),
                  url: v.partial(v.object({})),
                }),
              ),
              Name: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Name'] })),
                  title: v.partial(v.object({})),
                  type: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                }),
              ),
              Publisher: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['%3E%24Pb'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Publisher'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['c5ee409a-f307-4176-99ee-6e424fa89afa'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['NYT'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: 'c5ee409a-f307-4176-99ee-6e424fa89afa',
                                name: 'NYT',
                              },
                              {
                                color: 'blue',
                                id: '1b9b0c0c-17b0-4292-ad12-1364a51849de',
                                name: 'Netflix',
                              },
                              {
                                color: 'brown',
                                id: 'f3533637-278f-4501-b394-d9753bf3c101',
                                name: 'Indie',
                              },
                              {
                                color: 'yellow',
                                id: 'e70d713c-4be4-4b40-a44d-fb413c8b9d7e',
                                name: 'Bon Appetit',
                              },
                              {
                                color: 'pink',
                                id: '9c2bd667-0a10-4be4-a044-35a537a14ab9',
                                name: 'Franklin Institute',
                              },
                              {
                                color: 'orange',
                                id: '6849b5f0-e641-4ec5-83cb-1ffe23011060',
                                name: 'Springer',
                              },
                              {
                                color: 'gray',
                                id: '6a5bff63-a72d-4464-a5d0-1a601af2adf6',
                                name: 'Emerald Group',
                              },
                              {
                                color: 'red',
                                id: '01f82d08-aa1f-4884-a4e0-3bc32f909ec4',
                                name: 'The Atlantic',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              'Publishing/Release Date': v.partial(
                v.object({
                  date: v.partial(v.object({})),
                  id: v.pipe(v.string(), v.metadata({ examples: ['%3Fex%2B'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Publishing/Release Date'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['date'] })),
                }),
              ),
              Read: v.partial(
                v.object({
                  checkbox: v.partial(v.object({})),
                  id: v.pipe(v.string(), v.metadata({ examples: ['_MWJ'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Read'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['checkbox'] })),
                }),
              ),
              'Score /5': v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: [')Y7%22'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Score /5'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['5c944de7-3f4b-4567-b3a1-fa2c71c540b6'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['⭐️⭐️⭐️⭐️⭐️'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: '5c944de7-3f4b-4567-b3a1-fa2c71c540b6',
                                name: '⭐️⭐️⭐️⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: 'b7307e35-c80a-4cb5-bb6b-6054523b394a',
                                name: '⭐️⭐️⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: '9b1e1349-8e24-40ba-bbca-84a61296bc81',
                                name: '⭐️⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: '66d3d050-086c-4a91-8c56-d55dc67e7789',
                                name: '⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: 'd3782c76-0396-467f-928e-46bf0c9d5fba',
                                name: '⭐️',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              Status: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['%60zz5'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Status'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['yellow'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['8c4a056e-6709-4dd1-ba58-d34d9480855a'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Ready to Start'] }),
                              ),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'yellow',
                                id: '8c4a056e-6709-4dd1-ba58-d34d9480855a',
                                name: 'Ready to Start',
                              },
                              {
                                color: 'red',
                                id: '5925ba22-0126-4b58-90c7-b8bbb2c3c895',
                                name: 'Reading',
                              },
                              {
                                color: 'blue',
                                id: '59aa9043-07b4-4bf4-8734-3164b13af44a',
                                name: 'Finished',
                              },
                              {
                                color: 'red',
                                id: 'f961978d-02eb-4998-933a-33c2ec378564',
                                name: 'Listening',
                              },
                              {
                                color: 'red',
                                id: '1d450853-b27a-45e2-979f-448aa1bd35de',
                                name: 'Watching',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              Summary: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['%3F%5C25'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Summary'] })),
                  rich_text: v.partial(v.object({})),
                  type: v.pipe(v.string(), v.metadata({ examples: ['rich_text'] })),
                }),
              ),
              Type: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['%2F7eo'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Type'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['f96d0d0a-5564-4a20-ab15-5f040d49759e'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['Article'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: 'f96d0d0a-5564-4a20-ab15-5f040d49759e',
                                name: 'Article',
                              },
                              {
                                color: 'default',
                                id: '4ac85597-5db1-4e0a-9c02-445575c38f76',
                                name: 'TV Series',
                              },
                              {
                                color: 'default',
                                id: '2991748a-5745-4c3b-9c9b-2d6846a6fa1f',
                                name: 'Film',
                              },
                              {
                                color: 'default',
                                id: '82f3bace-be25-410d-87fe-561c9c22492f',
                                name: 'Podcast',
                              },
                              {
                                color: 'default',
                                id: '861f1076-1cc4-429a-a781-54947d727a4a',
                                name: 'Academic Journal',
                              },
                              {
                                color: 'default',
                                id: '9cc30548-59d6-4cd3-94bc-d234081525c4',
                                name: 'Essay Resource',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
            }),
          ),
          title: v.pipe(
            v.array(
              v.partial(
                v.object({
                  annotations: v.partial(
                    v.object({
                      bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                      italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    }),
                  ),
                  href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  plain_text: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Ever Better Reading List Title'] }),
                  ),
                  text: v.partial(
                    v.object({
                      content: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Ever Better Reading List Title'] }),
                      ),
                      link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    annotations: {
                      bold: false,
                      code: false,
                      color: 'default',
                      italic: false,
                      strikethrough: false,
                      underline: false,
                    },
                    href: null,
                    plain_text: 'Ever Better Reading List Title',
                    text: { content: 'Ever Better Reading List Title', link: null },
                    type: 'text',
                  },
                ],
              ],
            }),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://www.notion.so/8e2c2b769e1d47d287b9ed3035d607ae'] }),
          ),
        }),
      ),
    ),
  patchV1DatabasesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/databases/{id}',
      tags: ['Databases'],
      summary: 'Update a database',
      description: 'Update a database',
      successDescription: '200 Success - Update a Database',
    })
    .input(
      v.object({
        id: v.string(),
        properties: v.optional(
          v.partial(
            v.object({
              'Wine Pairing': v.partial(v.object({ rich_text: v.partial(v.object({})) })),
            }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  text: v.partial(
                    v.object({
                      content: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Ever Better Reading List Title'] }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
            v.metadata({ examples: [[{ text: { content: 'Ever Better Reading List Title' } }]] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          cover: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          created_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-04-27T20:38:00.000Z'] })),
          icon: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['8e2c2b76-9e1d-47d2-87b9-ed3035d607ae'] }),
          ),
          last_edited_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['92a680bb-6970-4726-952b-4f4c03bff617'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2022-02-24T22:08:00.000Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['database'] })),
          parent: v.partial(
            v.object({
              page_id: v.pipe(
                v.string(),
                v.metadata({ examples: ['c4d39556-6364-46a1-8a61-ebbb668f7445'] }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['page_id'] })),
            }),
          ),
          properties: v.partial(
            v.object({
              Author: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['qNw_'] })),
                  multi_select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['15592971-7b30-43d5-9406-2eb69b13fcae'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Spencer Greenberg'] }),
                              ),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: '15592971-7b30-43d5-9406-2eb69b13fcae',
                                name: 'Spencer Greenberg',
                              },
                              {
                                color: 'default',
                                id: 'b80a988e-dccf-4f74-b764-6ca0e49ed1b8',
                                name: 'Seth Stephens-Davidowitz',
                              },
                              {
                                color: 'default',
                                id: '0e71ee06-199d-46a4-834c-01084c8f76cb',
                                name: 'Andrew Russell',
                              },
                              {
                                color: 'default',
                                id: '5807ec38-4879-4455-9f30-5352e90e8b79',
                                name: 'Lee Vinsel',
                              },
                              {
                                color: 'default',
                                id: '4cf10a64-f3da-449c-8e04-ce6e338bbdbd',
                                name: 'Megan Greenwell',
                              },
                              {
                                color: 'default',
                                id: '833e2c78-35ed-4601-badc-50c323341d76',
                                name: 'Kara Swisher',
                              },
                              {
                                color: 'default',
                                id: '82e594e2-b1c5-4271-ac19-1a723a94a533',
                                name: 'Paul Romer',
                              },
                              {
                                color: 'default',
                                id: 'ae3a2cbe-1fc9-4376-be35-331628b34623',
                                name: 'Karen Swallow Prior',
                              },
                              {
                                color: 'default',
                                id: 'da068e78-dfe2-4434-9fd7-b7450b3e5830',
                                name: 'Judith Shulevitz',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Author'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['multi_select'] })),
                }),
              ),
              Link: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['VVMi'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Link'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['url'] })),
                  url: v.partial(v.object({})),
                }),
              ),
              Name: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Name'] })),
                  title: v.partial(v.object({})),
                  type: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                }),
              ),
              Publisher: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['>$Pb'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Publisher'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['c5ee409a-f307-4176-99ee-6e424fa89afa'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['NYT'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: 'c5ee409a-f307-4176-99ee-6e424fa89afa',
                                name: 'NYT',
                              },
                              {
                                color: 'blue',
                                id: '1b9b0c0c-17b0-4292-ad12-1364a51849de',
                                name: 'Netflix',
                              },
                              {
                                color: 'brown',
                                id: 'f3533637-278f-4501-b394-d9753bf3c101',
                                name: 'Indie',
                              },
                              {
                                color: 'yellow',
                                id: 'e70d713c-4be4-4b40-a44d-fb413c8b9d7e',
                                name: 'Bon Appetit',
                              },
                              {
                                color: 'pink',
                                id: '9c2bd667-0a10-4be4-a044-35a537a14ab9',
                                name: 'Franklin Institute',
                              },
                              {
                                color: 'orange',
                                id: '6849b5f0-e641-4ec5-83cb-1ffe23011060',
                                name: 'Springer',
                              },
                              {
                                color: 'gray',
                                id: '6a5bff63-a72d-4464-a5d0-1a601af2adf6',
                                name: 'Emerald Group',
                              },
                              {
                                color: 'red',
                                id: '01f82d08-aa1f-4884-a4e0-3bc32f909ec4',
                                name: 'The Atlantic',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              'Publishing/Release Date': v.partial(
                v.object({
                  date: v.partial(v.object({})),
                  id: v.pipe(v.string(), v.metadata({ examples: ['?ex+'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Publishing/Release Date'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['date'] })),
                }),
              ),
              Read: v.partial(
                v.object({
                  checkbox: v.partial(v.object({})),
                  id: v.pipe(v.string(), v.metadata({ examples: ['_MWJ'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Read'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['checkbox'] })),
                }),
              ),
              'Score /5': v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: [')Y7"'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Score /5'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['5c944de7-3f4b-4567-b3a1-fa2c71c540b6'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['⭐️⭐️⭐️⭐️⭐️'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: '5c944de7-3f4b-4567-b3a1-fa2c71c540b6',
                                name: '⭐️⭐️⭐️⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: 'b7307e35-c80a-4cb5-bb6b-6054523b394a',
                                name: '⭐️⭐️⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: '9b1e1349-8e24-40ba-bbca-84a61296bc81',
                                name: '⭐️⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: '66d3d050-086c-4a91-8c56-d55dc67e7789',
                                name: '⭐️⭐️',
                              },
                              {
                                color: 'default',
                                id: 'd3782c76-0396-467f-928e-46bf0c9d5fba',
                                name: '⭐️',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              Status: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['`zz5'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Status'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['yellow'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['8c4a056e-6709-4dd1-ba58-d34d9480855a'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Ready to Start'] }),
                              ),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'yellow',
                                id: '8c4a056e-6709-4dd1-ba58-d34d9480855a',
                                name: 'Ready to Start',
                              },
                              {
                                color: 'red',
                                id: '5925ba22-0126-4b58-90c7-b8bbb2c3c895',
                                name: 'Reading',
                              },
                              {
                                color: 'blue',
                                id: '59aa9043-07b4-4bf4-8734-3164b13af44a',
                                name: 'Finished',
                              },
                              {
                                color: 'red',
                                id: 'f961978d-02eb-4998-933a-33c2ec378564',
                                name: 'Listening',
                              },
                              {
                                color: 'red',
                                id: '1d450853-b27a-45e2-979f-448aa1bd35de',
                                name: 'Watching',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              Summary: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['?\\25'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Summary'] })),
                  rich_text: v.partial(v.object({})),
                  type: v.pipe(v.string(), v.metadata({ examples: ['rich_text'] })),
                }),
              ),
              Type: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['/7eo'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Type'] })),
                  select: v.partial(
                    v.object({
                      options: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['f96d0d0a-5564-4a20-ab15-5f040d49759e'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['Article'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [
                            [
                              {
                                color: 'default',
                                id: 'f96d0d0a-5564-4a20-ab15-5f040d49759e',
                                name: 'Article',
                              },
                              {
                                color: 'default',
                                id: '4ac85597-5db1-4e0a-9c02-445575c38f76',
                                name: 'TV Series',
                              },
                              {
                                color: 'default',
                                id: '2991748a-5745-4c3b-9c9b-2d6846a6fa1f',
                                name: 'Film',
                              },
                              {
                                color: 'default',
                                id: '82f3bace-be25-410d-87fe-561c9c22492f',
                                name: 'Podcast',
                              },
                              {
                                color: 'default',
                                id: '861f1076-1cc4-429a-a781-54947d727a4a',
                                name: 'Academic Journal',
                              },
                              {
                                color: 'default',
                                id: '9cc30548-59d6-4cd3-94bc-d234081525c4',
                                name: 'Essay Resource',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              'Wine Pairing': v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['Y=H]'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Wine Pairing'] })),
                  rich_text: v.partial(v.object({})),
                  type: v.pipe(v.string(), v.metadata({ examples: ['rich_text'] })),
                }),
              ),
            }),
          ),
          title: v.pipe(
            v.array(
              v.partial(
                v.object({
                  annotations: v.partial(
                    v.object({
                      bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                      italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    }),
                  ),
                  href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  plain_text: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Ever Better Reading List Title'] }),
                  ),
                  text: v.partial(
                    v.object({
                      content: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Ever Better Reading List Title'] }),
                      ),
                      link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    annotations: {
                      bold: false,
                      code: false,
                      color: 'default',
                      italic: false,
                      strikethrough: false,
                      underline: false,
                    },
                    href: null,
                    plain_text: 'Ever Better Reading List Title',
                    text: { content: 'Ever Better Reading List Title', link: null },
                    type: 'text',
                  },
                ],
              ],
            }),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://www.notion.so/8e2c2b769e1d47d287b9ed3035d607ae'] }),
          ),
        }),
      ),
    ),
  postV1DatabasesIdQuery: oc
    .route({
      method: 'POST',
      path: '/v1/databases/{id}/query',
      tags: ['Databases'],
      summary: 'Query a database',
      description: 'Query a database',
      successDescription: '200 Success - Query a Database (Single Filter)',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['{{DATABASE_ID}}'] })),
        filter: v.optional(
          v.partial(
            v.object({
              property: v.pipe(v.string(), v.metadata({ examples: ['Status'] })),
              select: v.partial(
                v.object({ equals: v.pipe(v.string(), v.metadata({ examples: ['Reading'] })) }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          has_more: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          next_cursor: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          results: v.pipe(
            v.array(
              v.partial(
                v.object({
                  archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  cover: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  created_by: v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
                      ),
                      object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
                    }),
                  ),
                  created_time: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2021-04-27T20:38:00.000Z'] }),
                  ),
                  icon: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['557ef501-bfdb-4586-918e-4434f31bca8c'] }),
                  ),
                  last_edited_by: v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
                      ),
                      object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
                    }),
                  ),
                  last_edited_time: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2021-04-27T20:38:00.000Z'] }),
                  ),
                  object: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
                  parent: v.partial(
                    v.object({
                      database_id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['8e2c2b76-9e1d-47d2-87b9-ed3035d607ae'] }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['database_id'] })),
                    }),
                  ),
                  properties: v.partial(
                    v.object({
                      Author: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['qNw_'] })),
                          multi_select: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                                  id: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: ['ae3a2cbe-1fc9-4376-be35-331628b34623'],
                                    }),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Karen Swallow Prior'] }),
                                  ),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  {
                                    color: 'default',
                                    id: 'ae3a2cbe-1fc9-4376-be35-331628b34623',
                                    name: 'Karen Swallow Prior',
                                  },
                                ],
                              ],
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['multi_select'] })),
                        }),
                      ),
                      Link: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['VVMi'] })),
                          type: v.pipe(v.string(), v.metadata({ examples: ['url'] })),
                          url: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'https://www.theatlantic.com/entertainment/archive/2016/03/how-jane-eyre-created-the-modern-self/460461/',
                              ],
                            }),
                          ),
                        }),
                      ),
                      Name: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                          title: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  annotations: v.partial(
                                    v.object({
                                      bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                      code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                      color: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['default'] }),
                                      ),
                                      italic: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                                      strikethrough: v.pipe(
                                        v.boolean(),
                                        v.metadata({ examples: [false] }),
                                      ),
                                      underline: v.pipe(
                                        v.boolean(),
                                        v.metadata({ examples: [false] }),
                                      ),
                                    }),
                                  ),
                                  href: v.pipe(
                                    v.nullable(v.any()),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  plain_text: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Jane Eyre'] }),
                                  ),
                                  text: v.partial(
                                    v.object({
                                      content: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['Jane Eyre'] }),
                                      ),
                                      link: v.pipe(
                                        v.nullable(v.any()),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    }),
                                  ),
                                  type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  {
                                    annotations: {
                                      bold: false,
                                      code: false,
                                      color: 'default',
                                      italic: true,
                                      strikethrough: false,
                                      underline: false,
                                    },
                                    href: null,
                                    plain_text: 'Jane Eyre',
                                    text: { content: 'Jane Eyre', link: null },
                                    type: 'text',
                                  },
                                  {
                                    annotations: {
                                      bold: false,
                                      code: false,
                                      color: 'default',
                                      italic: false,
                                      strikethrough: false,
                                      underline: false,
                                    },
                                    href: null,
                                    plain_text: ' and the Invention of Self',
                                    text: { content: ' and the Invention of Self', link: null },
                                    type: 'text',
                                  },
                                ],
                              ],
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                        }),
                      ),
                      Publisher: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['%3E%24Pb'] })),
                          select: v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['red'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['01f82d08-aa1f-4884-a4e0-3bc32f909ec4'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['The Atlantic'] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                        }),
                      ),
                      'Publishing/Release Date': v.partial(
                        v.object({
                          date: v.partial(
                            v.object({
                              end: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                              start: v.pipe(v.string(), v.metadata({ examples: ['2016-10-03'] })),
                              time_zone: v.pipe(
                                v.nullable(v.any()),
                                v.metadata({ examples: [null] }),
                              ),
                            }),
                          ),
                          id: v.pipe(v.string(), v.metadata({ examples: ['%3Fex%2B'] })),
                          type: v.pipe(v.string(), v.metadata({ examples: ['date'] })),
                        }),
                      ),
                      Read: v.partial(
                        v.object({
                          checkbox: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          id: v.pipe(v.string(), v.metadata({ examples: ['_MWJ'] })),
                          type: v.pipe(v.string(), v.metadata({ examples: ['checkbox'] })),
                        }),
                      ),
                      'Score /5': v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: [')Y7%22'] })),
                          select: v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['66d3d050-086c-4a91-8c56-d55dc67e7789'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['⭐️⭐️'] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                        }),
                      ),
                      Status: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['%60zz5'] })),
                          select: v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['red'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['5925ba22-0126-4b58-90c7-b8bbb2c3c895'] }),
                              ),
                              name: v.pipe(v.string(), v.metadata({ examples: ['Reading'] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                        }),
                      ),
                      Summary: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['%3F%5C25'] })),
                          rich_text: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
                          type: v.pipe(v.string(), v.metadata({ examples: ['rich_text'] })),
                        }),
                      ),
                      Type: v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['%2F7eo'] })),
                          select: v.partial(
                            v.object({
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['9cc30548-59d6-4cd3-94bc-d234081525c4'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Essay Resource'] }),
                              ),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                        }),
                      ),
                    }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.notion.so/Jane-Eyre-and-the-Invention-of-Self-557ef501bfdb4586918e4434f31bca8c',
                      ],
                    }),
                  ),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    archived: false,
                    cover: null,
                    created_by: { id: '6794760a-1f15-45cd-9c65-0dfe42f5135a', object: 'user' },
                    created_time: '2021-04-27T20:38:00.000Z',
                    icon: null,
                    id: '557ef501-bfdb-4586-918e-4434f31bca8c',
                    last_edited_by: { id: '6794760a-1f15-45cd-9c65-0dfe42f5135a', object: 'user' },
                    last_edited_time: '2021-04-27T20:38:00.000Z',
                    object: 'page',
                    parent: {
                      database_id: '8e2c2b76-9e1d-47d2-87b9-ed3035d607ae',
                      type: 'database_id',
                    },
                    properties: {
                      Author: {
                        id: 'qNw_',
                        multi_select: [
                          {
                            color: 'default',
                            id: 'ae3a2cbe-1fc9-4376-be35-331628b34623',
                            name: 'Karen Swallow Prior',
                          },
                        ],
                        type: 'multi_select',
                      },
                      Link: {
                        id: 'VVMi',
                        type: 'url',
                        url: 'https://www.theatlantic.com/entertainment/archive/2016/03/how-jane-eyre-created-the-modern-self/460461/',
                      },
                      Name: {
                        id: 'title',
                        title: [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: true,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text: 'Jane Eyre',
                            text: { content: 'Jane Eyre', link: null },
                            type: 'text',
                          },
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text: ' and the Invention of Self',
                            text: { content: ' and the Invention of Self', link: null },
                            type: 'text',
                          },
                        ],
                        type: 'title',
                      },
                      Publisher: {
                        id: '%3E%24Pb',
                        select: {
                          color: 'red',
                          id: '01f82d08-aa1f-4884-a4e0-3bc32f909ec4',
                          name: 'The Atlantic',
                        },
                        type: 'select',
                      },
                      'Publishing/Release Date': {
                        date: { end: null, start: '2016-10-03', time_zone: null },
                        id: '%3Fex%2B',
                        type: 'date',
                      },
                      Read: { checkbox: false, id: '_MWJ', type: 'checkbox' },
                      'Score /5': {
                        id: ')Y7%22',
                        select: {
                          color: 'default',
                          id: '66d3d050-086c-4a91-8c56-d55dc67e7789',
                          name: '⭐️⭐️',
                        },
                        type: 'select',
                      },
                      Status: {
                        id: '%60zz5',
                        select: {
                          color: 'red',
                          id: '5925ba22-0126-4b58-90c7-b8bbb2c3c895',
                          name: 'Reading',
                        },
                        type: 'select',
                      },
                      Summary: { id: '%3F%5C25', rich_text: [], type: 'rich_text' },
                      Type: {
                        id: '%2F7eo',
                        select: {
                          color: 'default',
                          id: '9cc30548-59d6-4cd3-94bc-d234081525c4',
                          name: 'Essay Resource',
                        },
                        type: 'select',
                      },
                    },
                    url: 'https://www.notion.so/Jane-Eyre-and-the-Invention-of-Self-557ef501bfdb4586918e4434f31bca8c',
                  },
                  {
                    archived: false,
                    cover: null,
                    created_by: { id: '6794760a-1f15-45cd-9c65-0dfe42f5135a', object: 'user' },
                    created_time: '2021-04-27T20:38:00.000Z',
                    icon: null,
                    id: 'a1712d54-53e4-4893-a69d-4d581cd2c845',
                    last_edited_by: { id: '92a680bb-6970-4726-952b-4f4c03bff617', object: 'user' },
                    last_edited_time: '2021-05-12T06:07:00.000Z',
                    object: 'page',
                    parent: {
                      database_id: '8e2c2b76-9e1d-47d2-87b9-ed3035d607ae',
                      type: 'database_id',
                    },
                    properties: {
                      Author: {
                        id: 'qNw_',
                        multi_select: [
                          {
                            color: 'default',
                            id: '833e2c78-35ed-4601-badc-50c323341d76',
                            name: 'Kara Swisher',
                          },
                        ],
                        type: 'multi_select',
                      },
                      Link: {
                        id: 'VVMi',
                        type: 'url',
                        url: 'https://www.nytimes.com/2018/10/21/opinion/who-will-teach-silicon-valley-to-be-ethical.html',
                      },
                      Name: {
                        id: 'title',
                        title: [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text: 'Who Will Teach Silicon Valley to Be Ethical? ',
                            text: {
                              content: 'Who Will Teach Silicon Valley to Be Ethical? ',
                              link: null,
                            },
                            type: 'text',
                          },
                        ],
                        type: 'title',
                      },
                      Publisher: {
                        id: '%3E%24Pb',
                        select: {
                          color: 'default',
                          id: 'c5ee409a-f307-4176-99ee-6e424fa89afa',
                          name: 'NYT',
                        },
                        type: 'select',
                      },
                      'Publishing/Release Date': {
                        date: { end: null, start: '2018-10-21', time_zone: null },
                        id: '%3Fex%2B',
                        type: 'date',
                      },
                      Read: { checkbox: true, id: '_MWJ', type: 'checkbox' },
                      'Score /5': {
                        id: ')Y7%22',
                        select: {
                          color: 'default',
                          id: 'b7307e35-c80a-4cb5-bb6b-6054523b394a',
                          name: '⭐️⭐️⭐️⭐️',
                        },
                        type: 'select',
                      },
                      Status: {
                        id: '%60zz5',
                        select: {
                          color: 'red',
                          id: '5925ba22-0126-4b58-90c7-b8bbb2c3c895',
                          name: 'Reading',
                        },
                        type: 'select',
                      },
                      Summary: {
                        id: '%3F%5C25',
                        rich_text: [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text:
                              'Some think chief ethics officers could help technology companies navigate political and social questions.',
                            text: {
                              content:
                                'Some think chief ethics officers could help technology companies navigate political and social questions.',
                              link: null,
                            },
                            type: 'text',
                          },
                        ],
                        type: 'rich_text',
                      },
                      Type: {
                        id: '%2F7eo',
                        select: {
                          color: 'default',
                          id: 'f96d0d0a-5564-4a20-ab15-5f040d49759e',
                          name: 'Article',
                        },
                        type: 'select',
                      },
                    },
                    url: 'https://www.notion.so/Who-Will-Teach-Silicon-Valley-to-Be-Ethical-a1712d5453e44893a69d4d581cd2c845',
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
  getV1PagesId: oc
    .route({
      method: 'GET',
      path: '/v1/pages/{id}',
      tags: ['Pages'],
      summary: 'Retrieve a Page',
      description:
        'Retrieves a Page object using the ID in the request path. This endpoint exposes page properties, not page content. ',
      successDescription: '200 Success - Retrieve a Page',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })) }))
    .output(
      v.partial(
        v.object({
          archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          cover: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          created_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-04-27T20:38:00.000Z'] })),
          icon: v.partial(
            v.object({
              emoji: v.pipe(v.string(), v.metadata({ examples: ['📕'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['emoji'] })),
            }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['c4d39556-6364-46a1-8a61-ebbb668f7445'] }),
          ),
          last_edited_by: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['92a680bb-6970-4726-952b-4f4c03bff617'] }),
              ),
              object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
            }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2022-03-02T05:22:00.000Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
          parent: v.partial(
            v.object({
              page_id: v.pipe(
                v.string(),
                v.metadata({ examples: ['c1218692-102d-4b47-ab38-c21900b3557b'] }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['page_id'] })),
            }),
          ),
          properties: v.partial(
            v.object({
              title: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                  title: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          annotations: v.partial(
                            v.object({
                              bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                            }),
                          ),
                          href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                          plain_text: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Reading List'] }),
                          ),
                          text: v.partial(
                            v.object({
                              content: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Reading List'] }),
                              ),
                              link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                        }),
                      ),
                    ),
                    v.metadata({
                      examples: [
                        [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text: 'Reading List',
                            text: { content: 'Reading List', link: null },
                            type: 'text',
                          },
                        ],
                      ],
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                }),
              ),
            }),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://www.notion.so/Reading-List-c4d39556636446a18a61ebbb668f7445'],
            }),
          ),
        }),
      ),
    ),
  patchV1PagesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/pages/{id}',
      tags: ['Pages'],
      summary: 'Update Page properties ',
      description:
        'Updates a page by setting the values of any properties specified in the JSON body of the request. Properties not updated via parameters will remain unchanged. ',
      successDescription: '200 Success - Update Page properties',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })),
        properties: v.optional(
          v.partial(
            v.object({
              Status: v.partial(
                v.object({
                  select: v.partial(
                    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Reading'] })) }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          created_time: v.pipe(v.string(), v.metadata({ examples: ['2021-04-27T20:38:19.437Z'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['a1712d54-53e4-4893-a69d-4d581cd2c845'] }),
          ),
          last_edited_time: v.pipe(
            v.string(),
            v.metadata({ examples: ['2021-04-28T23:12:53.160Z'] }),
          ),
          object: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
          parent: v.partial(
            v.object({
              database_id: v.pipe(
                v.string(),
                v.metadata({ examples: ['8e2c2b76-9e1d-47d2-87b9-ed3035d607ae'] }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['database_id'] })),
            }),
          ),
          properties: v.partial(
            v.object({
              Author: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['qNw_'] })),
                  multi_select: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                          id: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['833e2c78-35ed-4601-badc-50c323341d76'] }),
                          ),
                          name: v.pipe(v.string(), v.metadata({ examples: ['Kara Swisher'] })),
                        }),
                      ),
                    ),
                    v.metadata({
                      examples: [
                        [
                          {
                            color: 'default',
                            id: '833e2c78-35ed-4601-badc-50c323341d76',
                            name: 'Kara Swisher',
                          },
                        ],
                      ],
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['multi_select'] })),
                }),
              ),
              Link: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['VVMi'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['url'] })),
                  url: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.nytimes.com/2018/10/21/opinion/who-will-teach-silicon-valley-to-be-ethical.html',
                      ],
                    }),
                  ),
                }),
              ),
              Name: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                  title: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          annotations: v.partial(
                            v.object({
                              bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                            }),
                          ),
                          href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                          plain_text: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['Who Will Teach Silicon Valley to Be Ethical? '],
                            }),
                          ),
                          text: v.partial(
                            v.object({
                              content: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: ['Who Will Teach Silicon Valley to Be Ethical? '],
                                }),
                              ),
                              link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                        }),
                      ),
                    ),
                    v.metadata({
                      examples: [
                        [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text: 'Who Will Teach Silicon Valley to Be Ethical? ',
                            text: {
                              content: 'Who Will Teach Silicon Valley to Be Ethical? ',
                              link: null,
                            },
                            type: 'text',
                          },
                        ],
                      ],
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
                }),
              ),
              Publisher: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['>$Pb'] })),
                  select: v.partial(
                    v.object({
                      color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['c5ee409a-f307-4176-99ee-6e424fa89afa'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['NYT'] })),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              'Publishing/Release Date': v.partial(
                v.object({
                  date: v.partial(
                    v.object({
                      end: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                      start: v.pipe(v.string(), v.metadata({ examples: ['2018-10-21'] })),
                    }),
                  ),
                  id: v.pipe(v.string(), v.metadata({ examples: ['?ex+'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['date'] })),
                }),
              ),
              Read: v.partial(
                v.object({
                  checkbox: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  id: v.pipe(v.string(), v.metadata({ examples: ['_MWJ'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['checkbox'] })),
                }),
              ),
              'Score /5': v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: [')Y7"'] })),
                  select: v.partial(
                    v.object({
                      color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['b7307e35-c80a-4cb5-bb6b-6054523b394a'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['⭐️⭐️⭐️⭐️'] })),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              Status: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['`zz5'] })),
                  select: v.partial(
                    v.object({
                      color: v.pipe(v.string(), v.metadata({ examples: ['red'] })),
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['5925ba22-0126-4b58-90c7-b8bbb2c3c895'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['Reading'] })),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
              Summary: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['?\\25'] })),
                  rich_text: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          annotations: v.partial(
                            v.object({
                              bold: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              code: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                              italic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              strikethrough: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                              underline: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                            }),
                          ),
                          href: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                          plain_text: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'Some think chief ethics officers could help technology companies navigate political and social questions.',
                              ],
                            }),
                          ),
                          text: v.partial(
                            v.object({
                              content: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: [
                                    'Some think chief ethics officers could help technology companies navigate political and social questions.',
                                  ],
                                }),
                              ),
                              link: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                        }),
                      ),
                    ),
                    v.metadata({
                      examples: [
                        [
                          {
                            annotations: {
                              bold: false,
                              code: false,
                              color: 'default',
                              italic: false,
                              strikethrough: false,
                              underline: false,
                            },
                            href: null,
                            plain_text:
                              'Some think chief ethics officers could help technology companies navigate political and social questions.',
                            text: {
                              content:
                                'Some think chief ethics officers could help technology companies navigate political and social questions.',
                              link: null,
                            },
                            type: 'text',
                          },
                        ],
                      ],
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['rich_text'] })),
                }),
              ),
              Type: v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['/7eo'] })),
                  select: v.partial(
                    v.object({
                      color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['f96d0d0a-5564-4a20-ab15-5f040d49759e'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['Article'] })),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  getV1PagesPageIdPropertiesPropertyId: oc
    .route({
      method: 'GET',
      path: '/v1/pages/{page_id}/properties/{property_id}',
      tags: ['Pages'],
      summary: 'Retrieve a Page Property Item',
      description: 'Retrieve a Page Property Item',
      successDescription: '200 Success - Retrieve a Page Property Item',
    })
    .input(
      v.object({
        page_id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })),
        property_id: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          object: v.pipe(v.string(), v.metadata({ examples: ['property_item'] })),
          select: v.partial(
            v.object({
              color: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['5c944de7-3f4b-4567-b3a1-fa2c71c540b6'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['⭐️⭐️⭐️⭐️⭐️'] })),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['select'] })),
        }),
      ),
    ),
  getV1UsersId: oc
    .route({
      method: 'GET',
      path: '/v1/users/{id}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve a user object using the ID specified in the request path.',
      successDescription: '200 Success - Retrieve a user',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{USER_ID}}'] })) }))
    .output(
      v.partial(
        v.object({
          avatar_url: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['6794760a-1f15-45cd-9c65-0dfe42f5135a'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Aman Gupta'] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          person: v.partial(
            v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['XXXXXXXXXXX'] })) }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
        }),
      ),
    ),
}
