import ThreadItem from './ThreadItem';

export default {
  title: 'Components/ThreadItem',
  component: ThreadItem,
  args: {
    authUserId: 'user-1',
    vote: () => {},
    thread: {
      id: 'thread-1',
      title: 'Bagaimana cara menguji reducer?',
      body: '<p>Saya baru belajar Redux dan ingin tahu cara menulis pengujian untuk reducer.</p>',
      category: 'testing',
      createdAt: '2026-01-01T08:30:00.000Z',
      totalComments: 4,
      upVotesBy: ['user-2'],
      downVotesBy: [],
      owner: {
        name: 'Budi',
        avatar: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
      },
    },
  },
};

export const Default = {};

export const VotedByMe = {
  args: {
    thread: {
      id: 'thread-2',
      title: 'Thread yang sudah kamu sukai',
      body: '<p>Tombol suka berwarna biru karena kamu sudah memberi vote.</p>',
      category: 'general',
      createdAt: '2026-01-02T10:00:00.000Z',
      totalComments: 0,
      upVotesBy: ['user-1', 'user-2'],
      downVotesBy: [],
      owner: {
        name: 'Sari',
        avatar: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
      },
    },
  },
};
