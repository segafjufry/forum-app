import VoteButtons from './VoteButtons';

export default {
  title: 'Components/VoteButtons',
  component: VoteButtons,
  args: {
    upVotesBy: ['user-2', 'user-3'],
    downVotesBy: ['user-4'],
    authUserId: 'user-1',
    onVote: () => {},
  },
};

export const NotVoted = {};

export const UpVoted = {
  args: { upVotesBy: ['user-1', 'user-2', 'user-3'] },
};

export const DownVoted = {
  args: { downVotesBy: ['user-1', 'user-4'] },
};

export const LoggedOut = {
  args: { authUserId: '' },
};
