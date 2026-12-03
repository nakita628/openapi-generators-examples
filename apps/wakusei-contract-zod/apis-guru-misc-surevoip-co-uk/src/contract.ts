import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['global'],
      summary: 'List global resources',
      successDescription: 'Return Status OK and/or resource list',
    })
    .input(
      z.object({
        hypermedia: z.enum(['yes', 'no']).default('yes').exactOptional(),
        'content-type': z
          .enum(['application/json', 'text/html', 'text/xml', 'application/xml'])
          .default('application/json')
          .exactOptional(),
      }),
    )
    .output(z.object({ status: z.literal('OK').exactOptional() })),
  getAnnouncements: oc
    .route({
      method: 'GET',
      path: '/announcements',
      tags: ['announcements'],
      summary: 'List global announcements',
      successDescription: 'Return Status OK and/or resource list',
    })
    .output(Paths1GetResponses200ContentApplication1jsonSchema),
  postAnnouncements: oc
    .route({
      method: 'POST',
      path: '/announcements',
      tags: ['announcements'],
      summary: 'Add a new announcement audio file',
      successStatus: 201,
      successDescription: 'File created on filesystem.',
    })
    .output(
      z.object({
        announcement: z
          .object({
            creation_date: z.string().exactOptional(),
            description: z.string().exactOptional(),
            file_internal: z.string().exactOptional(),
            filename: z.string().exactOptional(),
            id: z.string().exactOptional(),
            size: z.int().exactOptional(),
            src_ip_address: z.string().exactOptional(),
            url: z
              .object({
                download: z.string().exactOptional(),
                href: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getAreacodes: oc.route({
    method: 'GET',
    path: '/areacodes',
    tags: ['areacodes'],
    summary: 'List areacodes',
  }),
  getBilling: oc.route({
    method: 'GET',
    path: '/billing',
    tags: ['billing'],
    summary: 'List global billing detail',
  }),
  getCalls: oc
    .route({
      method: 'GET',
      path: '/calls',
      tags: ['calls'],
      summary: 'Validate a phone number by calling it once',
    })
    .input(
      z.object({
        validate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(Paths1GetResponses200ContentApplication1jsonSchema),
  postCalls: oc
    .route({
      method: 'POST',
      path: '/calls',
      tags: ['calls'],
      summary: 'Create phone calls with or without announcements and scheduled hangups',
      successStatus: 202,
      successDescription: 'Call creation request accepted.',
    })
    .input(
      z.object({
        announcement_at: z
          .string()
          .meta({
            description:
              'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
            examples: [180],
          })
          .exactOptional(),
        announcement_id: z
          .string()
          .meta({
            description:
              'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
            examples: ['hgCRVfWB4hGRSEAkICyA'],
          })
          .exactOptional(),
        caller_id: z
          .string()
          .meta({ description: 'The caller ID to show the b leg (to).', examples: [1224900123] }),
        from: z
          .string()
          .meta({
            description:
              'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
            examples: [442035159999],
          }),
        hangup_announcement_id: z
          .string()
          .meta({
            description:
              'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
            examples: ['RVfWB4hGRSEAkIXYCyA'],
          })
          .exactOptional(),
        hangup_at: z
          .string()
          .meta({
            description:
              'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
            examples: [300],
          })
          .exactOptional(),
        options: z
          .object({
            a_leg_caller_id: z
              .string()
              .meta({
                description: 'Change the caller ID shown to the a leg (from)',
                examples: [1224900123],
              })
              .exactOptional(),
            a_leg_only: z
              .int()
              .meta({
                description: 'Do not ring the "to" number, only the from and show "caller_id"',
                examples: [1],
              })
              .exactOptional(),
            cancel_key: z
              .int()
              .meta({
                description:
                  'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
                examples: [2],
              })
              .exactOptional(),
            connect_key: z
              .int()
              .meta({
                description:
                  'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
                examples: [1],
              })
              .exactOptional(),
            play_audio: z
              .array(
                z.object({
                  announcement_id: z
                    .string()
                    .meta({
                      description:
                        'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                      examples: ['zgL4QmsB6hGmv5YnsW_4lQ'],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The b leg of the call, i.e. the person you are calling',
            examples: [442035159995],
          }),
      }),
    )
    .output(z.object({ Call: z.string().exactOptional(), Location: z.string().exactOptional() })),
  getCharges: oc.route({
    method: 'GET',
    path: '/charges',
    tags: ['charges'],
    summary: 'List charges',
  }),
  postCharges: oc.route({
    method: 'POST',
    path: '/charges',
    tags: ['charges'],
    summary: 'Create charges for invoices',
    successStatus: 201,
    successDescription: 'Created,',
  }),
  getContacts: oc.route({
    method: 'GET',
    path: '/contacts',
    tags: ['contacts'],
    summary: 'List contacts',
  }),
  getCustomers: oc.route({
    method: 'GET',
    path: '/customers',
    tags: ['customers'],
    summary: 'List all customers or find your own account',
  }),
  getCustomersAccount: oc
    .route({
      method: 'GET',
      path: '/customers/{account}',
      tags: ['customers'],
      summary: 'Represents a customer',
      successDescription: 'Found',
    })
    .input(
      z.object({
        account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        address: z.string().exactOptional(),
        balance: z.int().exactOptional(),
        city: z.string().exactOptional(),
        company_name: z.string().exactOptional(),
        company_website: z.string().exactOptional(),
        country: z.string().exactOptional(),
        creditlimit: z.string().exactOptional(),
        email: z.string().exactOptional(),
        fax: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        postcode: z.string().exactOptional(),
        state: z.string().exactOptional(),
        username: z.int().exactOptional(),
      }),
    ),
  getCustomersAccountAnnouncements: oc
    .route({
      method: 'GET',
      path: '/customers/{account}/announcements',
      tags: ['announcements'],
      summary: 'List of announcement audio files',
    })
    .input(
      z.object({
        account: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        list: z
          .array(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
          .exactOptional(),
      }),
    ),
  getCustomersAccountAnnouncementsAnnouncementId: oc
    .route({
      method: 'GET',
      path: '/customers/{account}/announcements/{announcement_id}',
      tags: ['announcements'],
      summary: 'Represents an announcement audio file',
    })
    .input(z.object({ announcement_id: z.string() }))
    .output(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
  deleteCustomersAccountAnnouncementsAnnouncementId: oc.route({
    method: 'DELETE',
    path: '/customers/{account}/announcements/{announcement_id}',
    tags: ['announcements'],
    summary: 'Delete an announcement audio file',
    successStatus: 204,
  }),
  getFaxes: oc.route({
    method: 'GET',
    path: '/faxes',
    tags: ['faxes'],
    summary: 'List global ongoing faxes',
  }),
  getHosted: oc.route({
    method: 'GET',
    path: '/hosted',
    tags: ['hosted'],
    summary: 'List Hosted VoIP domains',
  }),
  getIpAddress: oc.route({
    method: 'GET',
    path: '/ip-address',
    tags: ['support'],
    summary: 'Return the IP address from where your API request originated',
  }),
  getMobile: oc.route({
    method: 'GET',
    path: '/mobile',
    tags: ['mobile'],
    summary: 'List mobile accounts',
  }),
  getNumbers: oc.route({
    method: 'GET',
    path: '/numbers',
    tags: ['numbers'],
    summary: 'List available SureVoIP Ofcom number allocations for purchase',
  }),
  getNumbersAreacodes: oc
    .route({
      method: 'GET',
      path: '/numbers/areacodes',
      tags: ['areacodes'],
      summary: 'Search available numbers by areacode',
      description: 'You can search by area name, area code or filter using both.\n',
    })
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string(),
      }),
    ),
  getPartners: oc.route({
    method: 'GET',
    path: '/partners',
    tags: ['partners'],
    summary: 'List SureVoIP Partner accounts',
  }),
  getPorting: oc.route({
    method: 'GET',
    path: '/porting',
    tags: ['porting'],
    summary: 'List ported numbers',
  }),
  getServiceStatus: oc.route({
    method: 'GET',
    path: '/service-status',
    tags: ['support'],
    summary: 'List all Service Status messages',
  }),
  getSip: oc.route({
    method: 'GET',
    path: '/sip',
    tags: ['sip'],
    summary: 'List all SIP accounts',
  }),
  getSms: oc.route({ method: 'GET', path: '/sms', tags: ['sms'], summary: 'List SMS' }),
  postSupportEcho: oc.route({
    method: 'POST',
    path: '/support/echo',
    tags: ['echo'],
    summary: 'Return your POSTed data for testing',
  }),
  getTopups: oc.route({
    method: 'GET',
    path: '/topups',
    tags: ['topups'],
    summary: 'List all account credit topups',
  }),
}
