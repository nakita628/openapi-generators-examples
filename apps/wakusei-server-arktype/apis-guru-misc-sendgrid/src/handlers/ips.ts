import { os } from '@orpc/server'
import { type } from 'arktype'
import { IpPoolResponseSchema, IpWarmupResponseSchema } from '../components'

export const getIps = os
  .route({
    method: 'GET',
    path: '/ips',
    tags: ['IP Addresses'],
    summary: 'Retrieve all IP addresses',
    description:
      '**This endpoint allows you to retrieve a list of all assigned and unassigned IPs.**\n\nResponse includes warm up status, pools, assigned subusers, and reverse DNS info. The start_date field corresponds to when warmup started for that IP.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
  })
  .input(
    type({
      'ip?': type('string'),
      'exclude_whitelabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subuser?': type('string'),
      'sort_by_direction?': type("'desc' | 'asc'"),
    }),
  )
  .output(
    type(
      type({
        assigned_at: type('number.integer | null').describe(
          'The date that the IP address was assigned to the user.',
        ),
        ip: type('string').describe('An IP address.'),
        pools: type('string[]').describe('The IP pools that this IP has been added to.'),
        'rdns?': type('string').describe('The reverse DNS record for this IP address.'),
        start_date: type('number | null').describe(
          'The date that the IP address was entered into warmup.',
        ),
        subusers: type('string[]').describe(
          'The subusers that are able to send email from this IP.',
        ),
        warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
        whitelabeled: type('boolean').describe(
          'Indicates if this IP address is associated with a reverse DNS record.',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIps = os
  .route({
    method: 'POST',
    path: '/ips',
    tags: ['IP Addresses'],
    summary: 'Add IPs',
    description: '**This endpoint is for adding a(n) IP Address(es) to your account.**',
    successStatus: 201,
  })
  .input(
    type({
      count: type('number.integer').describe('The amount of IPs to add to the account.'),
      'subusers?': type('string[]').describe('Array of usernames to be assigned a send IP.'),
      'warmup?': type('boolean').describe('Whether or not to warmup the IPs being added.'),
    }),
  )
  .output(
    type({
      ips: type(
        type({
          ip: type('string').describe('IP added to account.'),
          subusers: type('string[]').describe('Array of usernames assigned a send IP.'),
        }),
      )
        .array()
        .describe('List of IP objects.'),
      remaining_ips: type('number.integer').describe(
        'The number of IPs that can still be added to the user.',
      ),
      warmup: type('boolean').describe('Whether or not the IPs are being warmed up.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsAssigned = os
  .route({
    method: 'GET',
    path: '/ips/assigned',
    tags: ['IP Addresses'],
    summary: 'Retrieve all assigned IPs',
    description:
      '**This endpoint allows you to retrieve only assigned IP addresses.**\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
  })
  .output(
    type(
      type({
        ip: type('string').describe('The IP address.'),
        pools: type('string[]').describe('The IP pools that this IP address has been added to.'),
        start_date: type('number.integer').describe(
          'The start date that this IP address was entered into warmup.',
        ),
        warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsPools = os
  .route({
    method: 'GET',
    path: '/ips/pools',
    tags: ['IP Pools'],
    summary: 'Retrieve all IP pools',
    description: '**This endpoint allows you to get all of your IP pools.**',
  })
  .output(type(IpPoolResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsPools = os
  .route({
    method: 'POST',
    path: '/ips/pools',
    tags: ['IP Pools'],
    summary: 'Create an IP pool',
    description:
      '**This endpoint allows you to create an IP pool.**\n\nBefore you can create an IP pool, you need to activate the IP in your SendGrid account: \n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of your new IP pool.'),
    }),
  )
  .output(IpPoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsPoolsPoolName = os
  .route({
    method: 'GET',
    path: '/ips/pools/{pool_name}',
    tags: ['IP Pools'],
    summary: 'Retrieve all the IPs in a specified pool',
    description:
      '**This endpoint allows you to get all of the IP addresses that are in a specific IP pool.**',
  })
  .input(type({ pool_name: type('string') }))
  .output(
    type({
      'ips?': type('string[]').describe('The IP addresses that belong to this pool.'),
      'pool_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the IP pool.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpsPoolsPoolName = os
  .route({
    method: 'PUT',
    path: '/ips/pools/{pool_name}',
    tags: ['IP Pools'],
    summary: 'Rename an IP pool',
    description: '**This endpoint allows you to update the name of an IP pool.**',
  })
  .input(
    type({
      pool_name: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The new name for your IP pool.'),
    }),
  )
  .output(IpPoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpsPoolsPoolName = os
  .route({
    method: 'DELETE',
    path: '/ips/pools/{pool_name}',
    tags: ['IP Pools'],
    summary: 'Delete an IP pool',
    description: '**This endpoint allows you to delete an IP pool.**',
    successStatus: 204,
  })
  .input(type({ pool_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsPoolsPoolNameIps = os
  .route({
    method: 'POST',
    path: '/ips/pools/{pool_name}/ips',
    tags: ['IP Pools'],
    summary: 'Add an IP address to a pool',
    description:
      '**This endpoint allows you to add an IP address to an IP pool.**\n\nYou can add the same IP address to multiple pools. It may take up to 60 seconds for your IP address to be added to a pool after your request is made.\n\nBefore you can add an IP to a pool, you need to activate it in your SendGrid account:\n\n1. Log into your SendGrid account.  \n1. Navigate to **Settings** and then select **IP Addresses**.  \n1. Find the IP address you want to activate and then click **Edit**.  \n1. Check **Allow my account to send mail using this IP address**.\n1. Click **Save**.\n\nYou can retrieve all of your available IP addresses from the "Retrieve all IP addresses" endpoint.',
    successStatus: 201,
  })
  .input(
    type({
      pool_name: type('string'),
      'ip?': type('string').describe('The IP address that you want to add to the named pool.'),
    }),
  )
  .output(
    type({
      ip: type('string').describe('The IP address.'),
      pools: type('string[]').describe('The IP pools that this IP address has been added to.'),
      start_date: type('number.integer').describe(
        'A Unix timestamp indicating when the warmup process began for the added IP address.',
      ),
      warmup: type('boolean').describe('Indicates if the IP address is in warmup.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpsPoolsPoolNameIpsIp = os
  .route({
    method: 'DELETE',
    path: '/ips/pools/{pool_name}/ips/{ip}',
    tags: ['IP Pools'],
    summary: 'Remove an IP address from a pool',
    description: '**This endpoint allows you to remove an IP address from an IP pool.**',
    successStatus: 204,
  })
  .input(type({ pool_name: type('string'), ip: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsRemaining = os
  .route({
    method: 'GET',
    path: '/ips/remaining',
    tags: ['IP Addresses'],
    summary: 'Get remaining IPs count',
    description:
      '**This endpoint gets amount of IP Addresses that can still be created during a given period and the price of those IPs.**',
  })
  .output(
    type({
      results: type(
        type({
          period: type('string').describe('The length of time until user can add more IPs.'),
          price_per_ip: type('number').describe('The current cost to add an IP.'),
          remaining: type('number.integer').describe(
            'The number of IPs that can still be added to the user.',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsWarmup = os
  .route({
    method: 'GET',
    path: '/ips/warmup',
    tags: ['IP Warmup'],
    summary: 'Retrieve all IPs currently in warmup',
    description:
      '**This endpoint allows you to retrieve all of your IP addresses that are currently warming up.**',
  })
  .output(IpWarmupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsWarmup = os
  .route({
    method: 'POST',
    path: '/ips/warmup',
    tags: ['IP Warmup'],
    summary: 'Start warming up an IP address',
    description: '**This endpoint allows you to put an IP address into warmup mode.**',
  })
  .input(
    type({ 'ip?': type('string').describe('The IP address that you want to begin warming up.') }),
  )
  .output(IpWarmupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsWarmupIpAddress = os
  .route({
    method: 'GET',
    path: '/ips/warmup/{ip_address}',
    tags: ['IP Warmup'],
    summary: 'Retrieve the warmup status for a specific IP address',
    description:
      '**This endpoint allows you to retrieve the warmup status for a specific IP address.**\n\nYou can retrieve all of your warming IPs using the "Retrieve all IPs currently in warmup" endpoint.',
  })
  .input(type({ ip_address: type('string') }))
  .output(IpWarmupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpsWarmupIpAddress = os
  .route({
    method: 'DELETE',
    path: '/ips/warmup/{ip_address}',
    tags: ['IP Warmup'],
    summary: 'Stop warming up an IP address',
    description:
      '**This endpoint allows you to remove an IP address from warmup mode.**\n\nYour request will return a 204 status code if the specified IP was successfully removed from warmup mode. To retrieve details of the IP’s warmup status *before* removing it from warmup mode, call the  "Retrieve the warmpup status for a specific IP address" endpoint.',
    successStatus: 204,
  })
  .input(type({ ip_address: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpsIpAddress = os
  .route({
    method: 'GET',
    path: '/ips/{ip_address}',
    tags: ['IP Addresses'],
    summary: 'Retrieve all IP pools an IP address belongs to',
    description:
      '**This endpoint allows you to see which IP pools a particular IP address has been added to.**\n\nThe same IP address can be added to multiple IP pools.\n\nA single IP address or a range of IP addresses may be dedicated to an account in order to send email for multiple domains. The reputation of this IP is based on the aggregate performance of all the senders who use it.',
  })
  .input(type({ ip_address: type('string') }))
  .output(
    type({
      ip: type('string').describe('The IP address.'),
      pools: type('string[]').describe('The list of IP pools that this IP address belongs to.'),
      rdns: type('string').describe('The reverse DNS record for this IP address.'),
      start_date: type('number.integer | null').describe(
        'The date that the IP address was entered into warmup.',
      ),
      subusers: type('string[]').describe(
        'The subusers that can send email using this IP address.',
      ),
      warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
      whitelabeled: type('boolean').describe(
        'Indicates if this IP address is associated with a reverse DNS record.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
