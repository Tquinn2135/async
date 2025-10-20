
// setTimeout(() => console.log('Hi'), 2000)
// setTimeout(() => console.log('there!'), 2000)
// setTimeout(() => console.log('How'), 2000)
// setTimeout(() => console.log('are'), 2000)
// setTimeout(() => console.log('you?'), 2000)

// setTimeout(() => {
//     console.log('Hi')
//     setTimeout(() => {
//         console.log('there!')
//         setTimeout(() => {
//             console.log('How')
//             setTimeout(() => {
//                 console.log('are')
//                 setTimeout(() => {
//                     console.log('you?')
//                 }, 2000)
//             }, 2000)
//         }, 2000)
//     }, 2000)
// }, 2000)

// const printAfterDelay = seconds =>  (message, callback) => {
//      setTimeout(() => {
//           console.log(message)
//           if(callback) callback()
//      }, seconds * 1000)
// }

// const printAfter1s = printAfterDelay(1)
// printAfter1s("Hi", () =>
//      printAfter1s("there", () =>
//           printAfter1s("how", () =>
//                printAfter1s("are", () =>               
//                     printAfter1s("You")))))

const logMessage = seconds => message => new Promise(resolve => {
     setTimeout(() => {
          console.log(message)
          resolve()
     }, seconds * 1000)
})

const logAfter1s = logMessage(1)

logAfter1s('Hi')
     .then(() => logAfter1s('there!'))
     .then(() => logAfter1s('How'))
     .then(() => logAfter1s('are'))
     .then(() => logAfter1s('you?'))
