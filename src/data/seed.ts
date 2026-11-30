import { isoDaysFromNow } from '../lib/dates'
import type { SocialAccount, SocialPost } from '../types'

const SAMPLE_VIDEO =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

function sampleVideo(name: string) {
  return {
    kind: 'sample' as const,
    name,
    sampleUrl: SAMPLE_VIDEO,
  }
}

export function seedPosts(): SocialPost[] {
  const now = new Date().toISOString()
  return [
    {
      id: 'post_seed_draft_kitchen',
      title: 'Weeknight pasta in 15 minutes',
      caption:
        'A one-pan tomato pasta you can make after work without dirtying the whole kitchen. Garlic, chili, and a handful of basil do most of the work.',
      hashtags: ['weeknightdinner', 'pastarecipe', 'homecooking'],
      platforms: ['instagram', 'tiktok', 'youtube'],
      platformCopy: {
        instagram: {
          title: 'Weeknight pasta in 15 minutes',
          caption:
            'One pan. Fifteen minutes. That is the whole pitch.\n\nGarlic, chili flakes, crushed tomatoes, and pasta water. Finish with basil and a lot of pepper.',
        },
        tiktok: {
          title: 'Weeknight pasta in 15 minutes',
          caption:
            'POV: you got home late and still want something that tastes like you tried. One pan tomato pasta, 15 minutes, zero takeout.',
        },
        youtube: {
          title: '15-Minute One-Pan Tomato Pasta',
          caption:
            'A practical weeknight pasta with pantry ingredients. Chapters: ingredients, method, plating, leftover tips.',
        },
      },
      status: 'draft',
      scheduledFor: null,
      publishedAt: null,
      createdAt: isoDaysFromNow(-1, 18, 12),
      updatedAt: now,
      video: sampleVideo('weeknight-pasta.mp4'),
    },
    {
      id: 'post_seed_draft_desk',
      title: 'Desk reset for Monday',
      caption:
        'A five-minute desk reset: clear the cables, wipe the surface, and put tomorrow’s notebook where you can see it.',
      hashtags: ['desksetup', 'productivity', 'monday'],
      platforms: ['linkedin', 'x'],
      platformCopy: {
        linkedin: {
          title: 'Desk reset for Monday',
          caption:
            'I start the week with a five-minute desk reset. It is not productivity theatre. It is one less visual decision on Monday morning.',
        },
        x: {
          title: 'Desk reset for Monday',
          caption: 'Five-minute desk reset before Monday. Cables, wipe, notebook. That is the ritual.',
        },
      },
      status: 'draft',
      scheduledFor: null,
      publishedAt: null,
      createdAt: isoDaysFromNow(-2, 9, 4),
      updatedAt: isoDaysFromNow(-2, 9, 40),
      video: sampleVideo('desk-reset.mp4'),
    },
    {
      id: 'post_seed_sched_walk',
      title: 'City walk, late light',
      caption:
        'Golden hour along the river. No talking, just footsteps and the last light on the water.',
      hashtags: ['citywalk', 'goldenhour', 'weekend'],
      platforms: ['instagram', 'tiktok'],
      platformCopy: {
        instagram: {
          title: 'City walk, late light',
          caption:
            'Late light on the river. I walked until the streetlights came on and did not check my phone once.',
        },
        tiktok: {
          title: 'City walk, late light',
          caption: 'City walk soundtrack: tram bells, someone laughing two streets over, and this light.',
        },
      },
      status: 'scheduled',
      scheduledFor: isoDaysFromNow(2, 17, 30),
      publishedAt: null,
      createdAt: isoDaysFromNow(-3, 14, 0),
      updatedAt: isoDaysFromNow(-1, 11, 15),
      video: sampleVideo('city-walk.mp4'),
    },
    {
      id: 'post_seed_sched_behind',
      title: 'Behind the studio shelf',
      caption:
        'How we store props so a shoot can start in ten minutes. Labels, trays, and one ruthless “maybe later” box.',
      hashtags: ['studiotour', 'smallbusiness', 'workflow'],
      platforms: ['youtube', 'linkedin', 'facebook'],
      platformCopy: {
        youtube: {
          title: 'Studio Shelf Tour: How We Pack a Shoot in 10 Minutes',
          caption:
            'A practical shelf tour for a one-room studio. What stays on the rail, what goes in trays, and the box we refuse to open mid-shoot.',
        },
        linkedin: {
          title: 'Behind the studio shelf',
          caption:
            'Operations, not aesthetics: the shelf system we use so a two-person shoot can start on time.',
        },
        facebook: {
          title: 'Behind the studio shelf',
          caption:
            'A look at how we keep the studio shelf honest. Less pretty, more “we can find the clamp.”',
        },
      },
      status: 'scheduled',
      scheduledFor: isoDaysFromNow(5, 10, 0),
      publishedAt: null,
      createdAt: isoDaysFromNow(-4, 16, 20),
      updatedAt: isoDaysFromNow(-4, 16, 20),
      video: sampleVideo('studio-shelf.mp4'),
    },
    {
      id: 'post_seed_pub_market',
      title: 'Saturday market haul',
      caption:
        'Peaches, herbs, and a loaf that did not last the walk home. Saturday market, slightly chaotic, worth it.',
      hashtags: ['farmersmarket', 'weekend', 'seasonal'],
      platforms: ['instagram', 'facebook'],
      platformCopy: {
        instagram: {
          title: 'Saturday market haul',
          caption:
            'Market haul: peaches that smell like summer, too much basil, and bread we started eating on the tram.',
        },
        facebook: {
          title: 'Saturday market haul',
          caption: 'Saturday market haul and a reminder to bring a bigger bag next week.',
        },
      },
      status: 'published',
      scheduledFor: isoDaysFromNow(-3, 11, 0),
      publishedAt: isoDaysFromNow(-3, 11, 2),
      createdAt: isoDaysFromNow(-6, 8, 0),
      updatedAt: isoDaysFromNow(-3, 11, 2),
      video: sampleVideo('market-haul.mp4'),
    },
    {
      id: 'post_seed_pub_coffee',
      title: 'Pour-over, no fuss',
      caption:
        'A weekday pour-over with numbers you can remember: 15g coffee, 250g water, 3:00 on the clock.',
      hashtags: ['coffee', 'morningroutine'],
      platforms: ['youtube', 'tiktok'],
      platformCopy: {
        youtube: {
          title: 'Weekday Pour-Over in 3 Minutes',
          caption: 'A simple pour-over recipe for weekday mornings. Grind, bloom, pour, done.',
        },
        tiktok: {
          title: 'Pour-over, no fuss',
          caption: '15g / 250g / 3 minutes. That is the whole coffee recipe.',
        },
      },
      status: 'published',
      scheduledFor: isoDaysFromNow(-8, 7, 30),
      publishedAt: isoDaysFromNow(-8, 7, 31),
      createdAt: isoDaysFromNow(-10, 19, 0),
      updatedAt: isoDaysFromNow(-8, 7, 31),
      video: sampleVideo('pourover.mp4'),
    },
    {
      id: 'post_seed_failed_short',
      title: 'Clip: new intro sting',
      caption:
        'A two-second intro sting for the next batch of studio videos. Keep it quiet, keep it short.',
      hashtags: ['studio', 'branding'],
      platforms: ['youtube', 'instagram'],
      platformCopy: {
        youtube: {
          title: 'New intro sting',
          caption: 'Two-second intro sting. No logo slam, just a cut to the bench.',
        },
        instagram: {
          title: 'Clip: new intro sting',
          caption: 'Trying a quieter intro sting. If it feels like an ad, it is too loud.',
        },
      },
      status: 'failed',
      scheduledFor: isoDaysFromNow(-1, 9, 0),
      publishedAt: null,
      createdAt: isoDaysFromNow(-2, 20, 12),
      updatedAt: isoDaysFromNow(-1, 9, 1),
      video: sampleVideo('intro-sting.mp4'),
      failureMessage:
        'Could not publish to YouTube: no connected account and no API credentials. This app never sends videos in the demo. Open Settings, keep the YouTube adapter as a stub, then add a real OAuth flow later.',
    },
  ]
}

export function seedAccounts(): SocialAccount[] {
  return [
    {
      platformId: 'youtube',
      displayName: 'North Bench Studio',
      handle: '@northbench',
      status: 'demo',
      note: 'Shown as a demo channel. No YouTube API key is used.',
    },
    {
      platformId: 'instagram',
      displayName: 'North Bench',
      handle: '@northbench.studio',
      status: 'demo',
      note: 'Demo profile for previews only. Instagram is not connected.',
    },
    {
      platformId: 'tiktok',
      displayName: 'North Bench',
      handle: '@northbench',
      status: 'not_connected',
      note: 'Not connected. A TikTok adapter can be filled in later.',
    },
    {
      platformId: 'x',
      displayName: '',
      handle: '',
      status: 'not_connected',
      note: 'Not connected. Posts can still be drafted for X.',
    },
    {
      platformId: 'linkedin',
      displayName: 'North Bench Studio',
      handle: 'Company page (demo)',
      status: 'demo',
      note: 'Demo page. LinkedIn publishing is not configured.',
    },
    {
      platformId: 'facebook',
      displayName: '',
      handle: '',
      status: 'not_connected',
      note: 'Not connected. Facebook Page publishing can be added later.',
    },
  ]
}
