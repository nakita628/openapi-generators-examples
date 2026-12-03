import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        hypermedia: v.optional(v.optional(v.picklist(['yes', 'no']), 'yes')),
        'content-type': v.optional(
          v.optional(
            v.picklist(['application/json', 'text/html', 'text/xml', 'application/xml']),
            'application/json',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ status: v.literal('OK') }))),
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
      v.partial(
        v.object({
          announcement: v.partial(
            v.object({
              creation_date: v.string(),
              description: v.string(),
              file_internal: v.string(),
              filename: v.string(),
              id: v.string(),
              size: v.pipe(v.number(), v.integer()),
              src_ip_address: v.string(),
              url: v.partial(
                v.object({ download: v.string(), href: v.string(), title: v.string() }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        announcement_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
            ),
            v.metadata({ examples: [180] }),
          ),
        ),
        announcement_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
            ),
            v.metadata({ examples: ['hgCRVfWB4hGRSEAkICyA'] }),
          ),
        ),
        caller_id: v.pipe(
          v.string(),
          v.description('The caller ID to show the b leg (to).'),
          v.metadata({ examples: [1224900123] }),
        ),
        from: v.pipe(
          v.string(),
          v.description(
            'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
          ),
          v.metadata({ examples: [442035159999] }),
        ),
        hangup_announcement_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
            ),
            v.metadata({ examples: ['RVfWB4hGRSEAkIXYCyA'] }),
          ),
        ),
        hangup_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
            ),
            v.metadata({ examples: [300] }),
          ),
        ),
        options: v.optional(
          v.partial(
            v.object({
              a_leg_caller_id: v.pipe(
                v.string(),
                v.description('Change the caller ID shown to the a leg (from)'),
                v.metadata({ examples: [1224900123] }),
              ),
              a_leg_only: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Do not ring the "to" number, only the from and show "caller_id"'),
                v.metadata({ examples: [1] }),
              ),
              cancel_key: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
                ),
                v.metadata({ examples: [2] }),
              ),
              connect_key: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
                ),
                v.metadata({ examples: [1] }),
              ),
              play_audio: v.array(
                v.partial(
                  v.object({
                    announcement_id: v.pipe(
                      v.string(),
                      v.description(
                        'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                      ),
                      v.metadata({ examples: ['zgL4QmsB6hGmv5YnsW_4lQ'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description('The b leg of the call, i.e. the person you are calling'),
          v.metadata({ examples: [442035159995] }),
        ),
      }),
    )
    .output(v.partial(v.object({ Call: v.string(), Location: v.string() }))),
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
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          address: v.string(),
          balance: v.pipe(v.number(), v.integer()),
          city: v.string(),
          company_name: v.string(),
          company_website: v.string(),
          country: v.string(),
          creditlimit: v.string(),
          email: v.string(),
          fax: v.string(),
          firstname: v.string(),
          lastname: v.string(),
          phone: v.string(),
          postcode: v.string(),
          state: v.string(),
          username: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  getCustomersAccountAnnouncements: oc
    .route({
      method: 'GET',
      path: '/customers/{account}/announcements',
      tags: ['announcements'],
      summary: 'List of announcement audio files',
    })
    .input(
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          list: v.array(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
        }),
      ),
    ),
  getCustomersAccountAnnouncementsAnnouncementId: oc
    .route({
      method: 'GET',
      path: '/customers/{account}/announcements/{announcement_id}',
      tags: ['announcements'],
      summary: 'Represents an announcement audio file',
    })
    .input(v.object({ announcement_id: v.string() }))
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
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.string(),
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
