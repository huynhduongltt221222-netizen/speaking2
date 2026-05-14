import { SpeakingTest } from './types';

export const SPEAKING_TESTS: SpeakingTest[] = [
  {
    id: '2020.11',
    title: 'Speaking 2 - EN23 (2020.11)',
    task1: [
      { text: 'Is he single or married?' },
      { text: "I'm sorry. I can't come tonight." },
      { text: 'What a nice shirt!' },
      { text: 'Thank you very much indeed.' },
      { text: 'Why didn\'t you tell me that he was injured in the accident?' }
    ],
    task2: {
      situation: 'You are going to be a volunteer in a charity organization. Between an organization that rescues wildlife animals, a charity that helps people with HIV, and a charity that helps street children...',
      options: ['Wildlife animal rescue', 'Charity for people with HIV', 'Charity for street children'],
      question: 'Which one would you like to work for? Why?',
      vietnameseContext: 'Bạn chuẩn bị làm tình nguyện viên cho một tổ chức từ thiện. Giữa tổ chức giải cứu động vật hoang dã, tổ chức giúp đỡ người nhiễm HIV và tổ chức giúp đỡ trẻ em đường phố, bạn chọn tổ chức nào? Tại sao?'
    },
    task3: {
      topic: 'Regular exercises are advantageous.',
      vietnameseTopic: 'Lợi ích của việc tập thể dục thường xuyên.'
    }
  },
  {
    id: '2020.12',
    title: 'Speaking 2 - EN23 (2020.12)',
    task1: [
      { text: 'The film is so boring.' },
      { text: 'You are not fine, are you?' },
      { text: 'What a nice shirt!' },
      { text: 'Excuse me. Can you help me?' },
      { text: 'Your bedroom is really untidy. Again!' }
    ],
    task2: {
      situation: 'There is a vote for the most important technological wonder of the world. There are three choices: advances in healthcare, the development of air travel and space exploration.',
      options: ['Advances in healthcare', 'Development of air travel', 'Space exploration'],
      question: 'What is your vote? Why?',
      vietnameseContext: 'Có một cuộc bình chọn cho kỳ quan công nghệ quan trọng nhất thế giới. Có 3 lựa chọn: tiến bộ trong chăm sóc sức khỏe, sự phát triển của hàng không và thám hiểm không gian. Bạn bình chọn cái nào? Tại sao?'
    },
    task3: {
      topic: 'Our cities have changed dramatically over the last 10 years.',
      vietnameseTopic: 'Thành phố của chúng ta đã thay đổi đáng kể trong 10 năm qua.'
    }
  },
  {
    id: '2020.13',
    title: 'Speaking 2 - EN23 (2020.13)',
    task1: [
      { text: 'Could I have some tissues as well, please?' },
      { text: "What were the teenagers' first experiences of life in the camp?" },
      { text: 'Congratulations! I hear you are going to get married.' },
      { text: 'Do you think the person giving advice is older or younger?' },
      { text: 'Is he single or married?' }
    ],
    task2: {
      situation: 'You are going to do some sports to keep fit. Between doing aerobics, skiing and playing football...',
      options: ['Aerobics', 'Skiing', 'Playing football'],
      question: 'Which one might be the best choice? Why?',
      vietnameseContext: 'Bạn chuẩn bị chơi thể thao để giữ dáng. Giữa tập aerobic, trượt tuyết và đá bóng, lựa chọn nào là tốt nhất? Tại sao?'
    },
    task3: {
      topic: 'People travel for many reasons.',
      vietnameseTopic: 'Mọi người đi du lịch vì nhiều lý do khác nhau.'
    }
  },
  {
    id: '2020.17',
    title: 'Speaking 2 - EN23 (2020.17)',
    task1: [
      { text: "Why didn't you tell me that he was injured in the accident?" },
      { text: 'How do you do?' },
      { text: 'Bye! Have a good weekend!' },
      { text: 'Excuse me!' },
      { text: "Why didn't you tell me that he was injured in the accident?" }
    ],
    task2: {
      situation: 'You are going to buy a book for your nephew as a present. Among the following kinds of books: a comic book, a fairy tale, and a scientific book...',
      options: ['Comic book', 'Fairy tale', 'Scientific book'],
      question: 'Which one might be your best choice? Why?',
      vietnameseContext: 'Bạn chuẩn bị mua một cuốn sách tặng cháu trai. Giữa truyện tranh, truyện cổ tích và sách khoa học, bạn chọn cuốn nào? Tại sao?'
    },
    task3: {
      topic: 'Living in a nuclear family is advantageous.',
      vietnameseTopic: 'Lợi ích của việc sống trong gia đình hạt nhân (gia đình nhỏ).'
    }
  },
  {
    id: '2020.19',
    title: 'Speaking 2 - EN23 (2020.19)',
    task1: [
      { text: 'Hello, is that Andy?' },
      { text: "No, I'm afraid he's out at the moment. Can I take a message?" },
      { text: "Yes, please. Can you say that John called, and I'll get again later?" }
    ],
    task2: {
      situation: 'You are going to take up a hobby this summer vacation. Which one is your best choice - collecting stamps, fishing, or listening to music? Why?',
      options: ['Collecting stamps', 'Fishing', 'Listening to music'],
      question: 'Which one is your best choice? Why?',
      vietnameseContext: 'Bạn sẽ bắt đầu một sở thích mới vào kỳ nghỉ hè này. Lựa chọn nào tốt nhất: sưu tập tem, câu cá hay nghe nhạc? Tại sao?'
    },
    task3: {
      topic: 'Facebook brings more disadvantages than advantages.',
      vietnameseTopic: 'Facebook mang lại nhiều tác hại hơn là lợi ích.'
    }
  },
  {
    id: '2020.20',
    title: 'Speaking 2 - EN23 (2020.20)',
    task1: [
      { text: 'Is that everything?' },
      { text: "Er, let's have a look. We've got some apples, but there aren't any bananas." },
      { text: "And we've got some tea, but there isn't any coffee. OK, bananas and coffee." }
    ],
    task2: {
      situation: 'You have one hour at the weekend to watch TV. Between watching a sports program, a movie and a game show, which one might be your best choice? Why?',
      options: ['Sports program', 'Movie', 'Game show'],
      question: 'Which one might be your best choice? Why?',
      vietnameseContext: 'Bạn có 1 giờ vào cuối tuần để xem TV. Giữa chương trình thể thao, phim ảnh và trò chơi truyền hình, bạn chọn cái nào? Tại sao?'
    },
    task3: {
      topic: "University students' working part-time brings many benefits.",
      vietnameseTopic: 'Lợi ích của việc làm thêm đối với sinh viên đại học.'
    }
  }
];
