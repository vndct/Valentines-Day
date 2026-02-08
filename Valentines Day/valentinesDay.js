const image = document.getElementById('image');
const q = document.getElementById('q');
const yes = document.getElementById('yes');
const no = document.getElementById('no')
const body = document.getElementById('body');
            
            function nO(){
                let w = yes.clientWidth;
                let h = yes.clientHeight;

                image.src = 'Sad Guy GIF.gif';
                q.innerHTML = "Please be my Valentine";

                yes.style.width = w + 20 + 'px';
                yes.style.height = h + 20 + 'px';
            }

            function ye(){
                image.src = 'Happy Skeleton GIF.gif';
                q.innerHTML = "YEEEHEEEEEEEYYYY!!!!"
                yes.remove();
                no.remove();

                body.style.backgroundImage = 'url("I Love You Hearts GIF by Henque.gif")';
            }