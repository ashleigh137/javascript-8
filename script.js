class student
{
    constructor(name,year)
    {
        this.name=name
        this.year=year
    }

    age()
    {
        let date = new Date();
        return date.getFullYear() - this.year;
    }
}
obj1=new student ('Ashleigh',2012)
document.write("student name is=", obj1.name+"<br>")
document.write("student year is=", obj1.year+"<br>")
document.write("student age =", obj1.age()+"<hr>")

obj2=new student ('Lilly',2016)
document.write("student name is=", obj2.name+"<br>")
document.write("student year is=", obj2.year+"<br>")
document.write("student age =", obj2.age()+"<hr>")

class employee extends student
{

}

e1 = new employee ("Varu", 2004)
document.write("employee name is=", e1.name+"<br>")
document.write("employee year is=", e1.year+"<br>")
document.write("employee age =", e1.age()+"<hr>")