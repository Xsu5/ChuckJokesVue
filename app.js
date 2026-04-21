Vue.component('chuck-card', {
  props: ['icon_url', 'value', 'number'],
  template: `
    <div class="card chuck-card h-100">
      <div class="card-img-wrapper">
        <img :src="icon_url" class="card-img-top chuck-avatar" alt="Chuck Norris" />
        <span class="card-number">#{{ String(number).padStart(2, '0') }}</span>
      </div>
      <div class="card-body d-flex flex-column">
        <p class="card-text joke-text">{{ value }}</p>
      </div>
    </div>
  `
});

new Vue({
  el: '#app',
  data() {
    return {
      chuck: [
        {
          icon_url: "https://assets.chucknorris.host/img/avatar/chuck-norris.png",
          value: "Chuck Norris can skydive into outer space."
        },
        {
          icon_url: "https://assets.chucknorris.host/img/avatar/chuck-norris.png",
          value: "The chief export of Chuck Norris is pain."
        },
        {
          icon_url: "https://assets.chucknorris.host/img/avatar/chuck-norris.png",
          value: "Chuck Norris doesn't read books. He stares them down until he gets the information he wants."
        },
        {
          icon_url: "https://assets.chucknorris.host/img/avatar/chuck-norris.png",
          value: "Time waits for no man. Unless that man is Chuck Norris."
        },
        {
          icon_url: "https://assets.chucknorris.host/img/avatar/chuck-norris.png",
          value: "If you spell Chuck Norris in Scrabble, you win. Forever."
        },
      ]
    }
  }
});